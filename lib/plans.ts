export const DISCORD = "https://discord.gg/VAPynTvmC7";

export const moderationUsd = 50;
export const plans = [
  {
    id: "qa", label: "Q&A", name: "Q&A Growth", weeklyUsd: 139,
    description: "Give people a reason to ask better questions and come back to answer the next one.",
    features: ["Recurring question threads", "Prompts that draw out personal experience", "Weekly review of replies and participation"],
    example: "What’s one thing you wish you’d asked before your first freelance project?"
  },
  {
    id: "meme", label: "Memes", name: "Meme Growth", weeklyUsd: 119,
    description: "Build a shared sense of humor around the moments your members recognize.",
    features: ["Original, niche-specific memes", "Community caption challenges", "Weekly review of formats that catch on"],
    example: "Caption this — when the meeting that could’ve been an email gets a follow-up meeting."
  },
  {
    id: "education", label: "Education", name: "Educational Growth", weeklyUsd: 149,
    description: "Help beginners find useful answers and give experienced members a place to teach.",
    features: ["Step-by-step explainers", "Beginner help threads", "Topic planning based on recurring questions"],
    example: "What’s the simplest way you’ve found to explain compound interest to a beginner?"
  },
  {
    id: "productivity", label: "Productivity", name: "Productivity Growth", weeklyUsd: 169,
    description: "Turn individual habits into shared routines with regular check-ins.",
    features: ["Weekly accountability threads", "Small community challenges", "Follow-ups that invite members back"],
    example: "Friday check-in — what did you take off your to-do list for good this week?"
  },
  {
    id: "local", label: "Local", name: "Location-Based Growth", weeklyUsd: 179,
    description: "Make your subreddit a place where locals share useful tips and neighborhood news.",
    features: ["Local recommendations", "Weekend and event threads", "Neighborhood-specific discussion prompts"],
    example: "Which small business in your neighborhood deserves a longer line?"
  },
  {
    id: "fashion", label: "Fashion / Reps", name: "Fashion / Reps Growth", weeklyUsd: 199,
    description: "Get members swapping styling ideas, fit notes and detailed reviews.",
    features: ["Seasonal outfit prompts", "Member review templates", "Recurring fit and sizing discussions"],
    example: "Which piece from last winter is still in your weekly rotation?"
  },
  {
    id: "betting", label: "Betting", name: "Betting Growth", weeklyUsd: 199,
    description: "Host thoughtful sports discussions with clear rules and active moderation.",
    features: ["Community rules review", "Match discussion threads", "Responsible participation guidelines"],
    example: "Which match statistic tells you the least without seeing the full game?"
  },
  {
    id: "social", label: "Social media", name: "Social Media Growth", weeklyUsd: 169,
    description: "Give creators a place to share experiments and talk through platform changes.",
    features: ["Timely trend discussions", "Creator feedback threads", "Breakdowns of member experiments"],
    example: "What changed when you stopped posting every day? Share your before and after."
  },
  {
    id: "tech", label: "Technology", name: "Technology Growth", weeklyUsd: 179,
    description: "Connect curious readers with people who have hands-on technical experience.",
    features: ["Product and release discussions", "Technical deep dives", "Recurring troubleshooting threads"],
    example: "What’s the smallest tool in your developer setup that you’d miss the most?"
  },
  {
    id: "moderation", label: "Moderation", name: "Managed Moderation", weeklyUsd: moderationUsd,
    description: "Get an extra set of hands for day-to-day moderation during or after a campaign.",
    features: ["Review of existing rules", "Daily moderation support", "Coordination with your mod team"],
    example: "Monthly mod thread — which community rule could we make clearer?"
  },
  {
    id: "other", label: "Other", name: "Other Category", weeklyUsd: null,
    description: "Tell us what makes your subreddit different. We’ll propose a weekly plan and quote based on your goals.",
    features: ["Niche and audience research", "Custom post formats", "A reporting plan matched to your goals"],
    example: "If we ran one recurring thread just for this community, what would you want it to cover?"
  }
] as const;

export type PlanId = (typeof plans)[number]["id"];

export function findPlan(id: string) {
  return plans.find(plan => plan.id === id);
}

const growthRates = plans.flatMap(p => p.id === "moderation" || p.weeklyUsd === null ? [] : [p.weeklyUsd]);
export const growthRange = `$${Math.min(...growthRates)}–$${Math.max(...growthRates)}`;

export function weeklyPrice(id: PlanId, addModeration = false) {
  const base = findPlan(id)!.weeklyUsd;
  const extra = addModeration && id !== "moderation" ? moderationUsd : 0;
  if (base === null) return extra ? `Custom quote + $${extra}/week` : "Custom quote";
  return `$${base + extra}/week`;
}
