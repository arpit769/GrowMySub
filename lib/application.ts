import { z } from "zod";
import { findPlan } from "./plans";

export const community = z.string().trim().max(160)
  .transform(text => text.replace(/^(?:https?:\/\/)?(?:(?:www|old)\.)?reddit\.com\//i, "")
    .replace(/^\/?r\//i, "").replace(/\/$/, ""))
  .pipe(z.string().regex(/^[a-zA-Z0-9_]{2,21}$/, "Enter a subreddit name or its Reddit URL."))
  .transform(name => "r/" + name);

const count = z.number().int().min(0).max(2147483647);
const channel = z.enum(["Discord", "Telegram", "WhatsApp"]);
export const application = z.strictObject({
  requestId: z.uuid(),
  subreddit: community,
  plan: z.string().refine(value => !!findPlan(value), "Select a plan."),
  members: count,
  visitors: count,
  goals: z.string().trim().max(1000),
  moderation: z.boolean(),
  name: z.string().trim().min(1).max(100),
  email: z.email().max(254),
  channel,
  contact: z.string().trim().min(2).max(100),
  modConfirmed: z.literal(true),
  website: z.literal("")
}).refine(data => data.plan !== "moderation" || data.moderation, {
  message: "Select moderation support for this plan.", path: ["moderation"]
}).refine(data => data.channel !== "WhatsApp" || /^\+?[\d ()-]{7,25}$/.test(data.contact) && data.contact.replace(/\D/g, "").length >= 7, {
  message: "Enter your WhatsApp number with country code.", path: ["contact"]
});

export type Application = z.output<typeof application>;

export function applicationReference(requestId: string) {
  return "GMS-" + requestId.slice(0, 8).toUpperCase();
}
