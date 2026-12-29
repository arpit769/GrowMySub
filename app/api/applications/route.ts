import { applicationMode } from "@/lib/mode";
import { application, applicationReference, type Application } from "@/lib/application";
import { saveApplication } from "@/lib/database";
import { findPlan, weeklyPrice } from "@/lib/plans";

export const runtime = "nodejs";

function fail(status: number, error: string) {
  return Response.json({ error }, { status });
}

async function submitToFormspree(data: Application, origin: string) {
  const id = process.env.FORMSPREE_FORM_ID;
  if (!id || !/^[a-zA-Z0-9]{6,64}$/.test(id)) {
    return fail(503, "Applications are temporarily unavailable. Please contact us directly.");
  }

  const plan = findPlan(data.plan)!;
  const reference = applicationReference(data.requestId);
  const timeout = AbortSignal.timeout(12000);
  try {
    const response = await fetch(`https://formspree.io/f/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Referer: origin + "/" },
      redirect: "error",
      cache: "no-store",
      signal: timeout,
      // Only send validated application fields. The empty website honeypot stays here.
      body: JSON.stringify({
        subject: "GrowMySub application " + reference,
        reference, requestId: data.requestId,
        name: data.name, email: data.email, channel: data.channel, contact: data.contact,
        subreddit: data.subreddit, members: data.members, visitors: data.visitors, goals: data.goals,
        plan: plan.id, planName: plan.name, weeklyCost: weeklyPrice(plan.id, data.moderation),
        moderation: data.moderation, modConfirmed: data.modConfirmed
      })
    });
    if (response.status === 429) return fail(429, "Too many applications. Please wait a minute and try again.");
    if (response.status === 400 || response.status === 422) {
      return fail(422, "Please check your email and application details, then try again.");
    }
    // Neither provider error bodies nor redirect destinations belong in the browser.
    if (!response.ok) return fail(502, "We couldn’t submit your application. Please try again later.");
    if (response.status !== 204) {
      const result = await response.json();
      const accepted = result?.ok === true ||
        (result?.ok === undefined && typeof result?.next === "string" && result.next.length > 0);
      if (!accepted || result.error || result.errors?.length) {
        return fail(502, "We couldn’t confirm your application. Please try again later.");
      }
    }
    return Response.json({ reference }, { status: 201 });
  } catch {
    if (timeout.aborted) return fail(504, "The request timed out. We couldn’t confirm receipt. Please try again later.");
    return fail(502, "We couldn’t confirm your application. Please try again later.");
  }
}

const maxBytes = 16384;
async function readJson(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    bytes += chunk.value.byteLength;
    if (bytes > maxBytes) {
      await reader.cancel();
      throw new RangeError();
    }
    text += decoder.decode(chunk.value, {stream: true});
  }
  return JSON.parse(text + decoder.decode());
}

export async function POST(request: Request) {
  const mode = applicationMode();
  const host = request.headers.get("host");
  const origin = request.headers.get("origin");
  const source = origin && URL.canParse(origin) ? new URL(origin) : null;
  if (!host || !source || source.origin !== origin || !["http:", "https:"].includes(source.protocol) || source.host !== host ||
      (mode === "local" && !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host))) {
    return fail(403, "Open the application from this site.");
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return fail(415, "Expected JSON.");
  }
  let body;
  try {
    body = await readJson(request);
  } catch (e) {
    return e instanceof RangeError ? fail(413, "Application too large.") : fail(400, "Invalid request.");
  }
  const parsed = application.safeParse(body);
  if (!parsed.success) return fail(422, "Check your application details and try again.");
  const expectedMode = request.headers.get("x-application-mode");
  if (expectedMode && expectedMode !== mode) {
    return fail(409, "The submission settings changed. Please reload the page before applying.");
  }
  if (mode === "formspree") return submitToFormspree(parsed.data, source.origin);
  try {
    const reference = await saveApplication(mode, parsed.data);
    return Response.json({ reference }, { status: 201 });
  } catch {
    console.error("GrowMySub could not save the application. Check the database configuration and schema.");
    return fail(503, "We couldn’t save your application. Please retry in a moment.");
  }
}
