import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/applications/route";
import { plans, weeklyPrice } from "../lib/plans";

const origin = "http://127.0.0.1:3210";
const sample = {
  requestId: "a12b345c-0d4e-45ef-abe9-52bdf87b096b",
  subreddit: "https://www.reddit.com/r/ExampleSub/", members: 0, visitors: 23,
  goals: "  More weekend discussions  ", plan: "qa", moderation: true,
  name: "Demo User", email: "test@example.com", channel: "Telegram",
  contact: "@example", modConfirmed: true, website: ""
};

// Each test file runs in its own process. No live configuration or fetch is used.
function mockProvider(t: TestContext, reply: () => Promise<Response>) {
  process.env.APPLICATION_MODE = "formspree";
  process.env.FORMSPREE_FORM_ID = "testonly";
  return t.mock.method(globalThis, "fetch", reply);
}

function submit(data: unknown = sample, headers: Record<string, string> = {}) {
  return POST(new Request(origin + "/api/applications", {
    method: "POST",
    headers: { Origin: origin, Host: new URL(origin).host, "Content-Type": "application/json",
      "X-Application-Mode": "formspree", ...headers },
    body: typeof data === "string" ? data : JSON.stringify(data)
  }));
}

test("all plans forward only validated fields, a matching reference and the server price", async t => {
  const provider = mockProvider(t, async () => Response.json({ok:true, next:"https://example.org/thanks"}));
  assert.equal(plans.length, 11);
  for (const plan of plans) {
    const moderation = plan.id === "qa" || plan.id === "moderation";
    const response = await submit({...sample, plan: plan.id, moderation});
    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), {reference: "GMS-A12B345C"});
    const [url, options] = provider.mock.calls.at(-1)!.arguments;
    assert.equal(url, "https://formspree.io/f/testonly");
    assert.equal(options?.method, "POST");
    assert.equal(options?.cache, "no-store");
    assert.equal(options?.redirect, "error");
    assert.ok(options?.signal instanceof AbortSignal);
    assert.deepEqual(options.headers, {
      Accept: "application/json", "Content-Type": "application/json", Referer: origin + "/"
    });
    assert.deepEqual(JSON.parse(String(options.body)), {
      subject: "GrowMySub application GMS-A12B345C", reference: "GMS-A12B345C",
      requestId: sample.requestId, name: sample.name, email: sample.email,
      channel: sample.channel, contact: sample.contact, subreddit: "r/ExampleSub",
      members: 0, visitors: 23, goals: "More weekend discussions", plan: plan.id,
      planName: plan.name, weeklyCost: weeklyPrice(plan.id, moderation),
      moderation, modConfirmed: true
    });
  }
  assert.equal(provider.mock.callCount(), 11);
});

test("accepted responses never redirect the visitor or expose a provider URL", async t => {
  for (const reply of [new Response(null, {status:204}), Response.json({next:"https://example.org/thanks"})]) {
    const provider = mockProvider(t, async () => reply);
    const response = await submit({...sample, goals:"", channel:"WhatsApp", contact:"+1 555 010 2000"});
    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), {reference:"GMS-A12B345C"});
    assert.equal(response.headers.get("Location"),null);
    provider.mock.restore();
  }
});

test("origin, content type, byte limit, validation and stale form guards run before forwarding", async t => {
  const provider = mockProvider(t, async () => Response.json({ok: true}));
  for (const badOrigin of ["", "null", "https://example.com", origin + "/page", "ftp://127.0.0.1:3210"]) {
    assert.equal((await submit(sample, {Origin: badOrigin})).status, 403);
  }
  assert.equal((await submit(sample, {"Content-Type":"text/plain"})).status, 415);
  assert.equal((await submit("{")).status, 400);
  assert.equal((await submit({...sample, goals:"界".repeat(6000)})).status, 413);
  assert.equal((await submit(sample, {"X-Application-Mode":"local"})).status, 409);
  for (const invalid of [{website:"spam"}, {modConfirmed:false}, {channel:"WhatsApp"}, {email:"bad"},
    {plan:"unknown"}, {weeklyCost:"$1/week"}, {members:-1}, {visitors:2.5}, {goals:"a".repeat(1001)}]) {
    assert.equal((await submit({...sample, ...invalid})).status, 422);
  }
  assert.equal(provider.mock.callCount(), 0);
});

test("missing or invalid configuration cannot forward to another destination", async t => {
  const provider = mockProvider(t, async () => Response.json({ok:true}));
  for (const id of ["", "../other", "https://example.org", "testonly?redirect=1"]) {
    process.env.FORMSPREE_FORM_ID = id;
    assert.equal((await submit()).status,503);
  }
  assert.equal(provider.mock.callCount(), 0);
});

test("rejections, rate limits, network errors and unconfirmed responses never produce a receipt or leak details", async t => {
  const cases: [() => Promise<Response>, number, RegExp][] = [
    [async () => Response.json({errors:[{message:sample.email}]},{status:422}),422,/check your email/i],
    [async () => new Response(sample.email, {status:429}),429,/wait a minute/i],
    [async () => new Response(sample.email, {status:500}),502,/try again/i],
    [async () => new Response("<html>Unexpected page</html>"),502,/confirm/i],
    [async () => Response.json({ok:false, next:"https://example.org"}),502,/confirm/i],
    [async () => Response.json({}),502,/confirm/i],
    [async () => Response.json({ok:true, errors:[{message:sample.email}]}),502,/confirm/i],
    [async () => { throw new Error(sample.email); },502,/confirm/i]
  ];
  for (const [reply, status, message] of cases) {
    const provider = mockProvider(t, reply);
    const response = await submit();
    assert.equal(response.status, status);
    const body = await response.json();
    assert.deepEqual(Object.keys(body), ["error"]);
    assert.match(body.error, message);
    assert.ok(!body.error.includes(sample.email));
    assert.equal(provider.mock.callCount(), 1);
    provider.mock.restore();
  }
});

test("time outs give an explicit retry message without an automatic resubmission", async t => {
  const timeout = t.mock.method(AbortSignal, "timeout", () => AbortSignal.abort());
  const provider = mockProvider(t, async () => { throw new DOMException("Timed out", "TimeoutError"); });
  const response = await submit();
  assert.equal(response.status, 504);
  assert.match((await response.json()).error, /timed out/);
  assert.equal(timeout.mock.calls[0].arguments[0], 12000);
  assert.equal(provider.mock.callCount(), 1);
});
