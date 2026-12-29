import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { community, application } from "../lib/application";
import { insertApplication } from "../lib/database";
import { growthRange, plans, weeklyPrice } from "../lib/plans";

test("weekly prices reflect the increases and only charge moderation once", () => {
  assert.deepEqual(Object.fromEntries(plans.map(p => [p.id, p.weeklyUsd])), {
    meme:119, qa:139, education:149, productivity:169, local:179, fashion:199,
    betting:199, social:169, tech:179, moderation:50, other:null
  });
  assert.equal(growthRange, "$119–$199");
  assert.equal(weeklyPrice("qa", true), "$189/week");
  assert.equal(weeklyPrice("moderation", true), "$50/week");
  assert.equal(weeklyPrice("other"), "Custom quote");
  assert.equal(weeklyPrice("other", true), "Custom quote + $50/week");
});

const sample = {
  requestId: crypto.randomUUID(),
  subreddit: "https://www.reddit.com/r/ExampleSub/",
  members: 0, visitors: 25, goals: "I’d like to build a weekly Q&A.",
  plan: "qa", moderation: false,
  name: "Demo User", email: "test@example.com", channel: "Discord",
  contact: "sample", modConfirmed: true, website: ""
};

test("canonical community names preserve case and accept real Reddit community URLs", () => {
  for (const value of ["ExampleSub", "r/ExampleSub", "/r/ExampleSub/", sample.subreddit]) {
    assert.equal(community.parse(value), "r/ExampleSub");
  }
  for (const value of ["", "x", "my sub", "https://other.test/r/Example", "r/abc/comments/123"]) {
    assert.equal(community.safeParse(value).success, false);
  }
});

test("reject unknown plans, invalid volume, hidden spam and missing contact or mod consent", () => {
  for (const update of [
    {plan:"starter"}, {members:-1}, {visitors:3.5}, {website:"spam"}, {modConfirmed:false},
    {email:"invalid"}, {channel:"WhatsApp"}, {goals:"a".repeat(1001)}, {name:"  "}, {plan:"moderation"}
  ]) {
    assert.equal(application.safeParse({...sample, ...update}).success, false);
  }
});

test("the PostgreSQL schema stores a validated application once even after retry", async () => {
  const db = new PGlite();
  try {
    await db.exec(await readFile("lib/schema.sql", "utf8"));
    const data = application.parse(sample);
    const run = (sql: string, values: unknown[]) => db.query(sql, values);
    const reference = await insertApplication(run, data);
    assert.equal(await insertApplication(run, data), reference);
    const stored = await db.query("SELECT plan_id, subreddit, goals, status FROM applications");
    assert.deepEqual(stored.rows, [{plan_id: "qa", subreddit: "r/ExampleSub", goals: sample.goals, status: "new"}]);
  } finally {
    await db.close();
  }
});
