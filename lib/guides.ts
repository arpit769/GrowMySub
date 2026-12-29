import { foundations } from "./articles/foundations";
import { onboarding } from "./articles/onboarding";
import { discovery } from "./articles/discovery";
import { communities } from "./articles/communities";
import { planning } from "./articles/planning";
import { participation } from "./articles/participation";
import { retention } from "./articles/retention";
import { moderation } from "./articles/moderation";
import { analytics } from "./articles/analytics";
import { reporting } from "./articles/reporting";

const references = {
  settings: ["Community settings", "15484546290068-Community-settings"],
  discovery: ["Community discovery", "15484078610708-How-can-I-control-how-people-find-my-community"],
  flair: ["Post flair", "15484545678996-Post-Flair"],
  userflair: ["User flair", "205242695-How-do-I-get-user-flair"],
  sidebar: ["Sidebar widgets", "15484474697748-Sidebar-Widgets"],
  wiki: ["Community wikis", "15484260038420-Reddit-wikis-for-your-communities"],
  search: ["Reddit search", "19696541895316-Available-search-features"],
  repost: ["Reposting and sharing", "15484442458900-How-to-repost-fka-crosspost-or-share-content-into-your-community"],
  ama: ["AMA checklist for moderators", "26342824868756-AMA-checklist-for-moderators"],
  events: ["Hosting events", "15484368382612-Hosting-events-large-and-small"],
  guidance: ["Post and comment guidance", "17625458521748-Automations-Post-Comment-Guidance-Set-Up"],
  expectations: ["Setting expectations", "27031214413588-Moderator-Code-of-Conduct-Rule-2-Set-Appropriate-and-Reasonable-Expectations"],
  poststats: ["Post and comment insights", "35363096996500-Post-Comment-Insights"],
  highlights: ["Community highlights", "15484641176724-Community-highlights-sticky-posts"],
  responses: ["Saved responses", "15484471320980-Saved-Responses"],
  rules: ["Community rules", "15484500104212-Rules"],
  spam: ["Spam", "360043504051-Spam"],
  recruit: ["Recruiting new moderators", "15484067270932-Recruiting-new-moderators"],
  permissions: ["Moderator permissions", "15484498369428-User-Management-moderators-and-permissions"],
  training: ["Training new moderators", "15484187090580-Training-new-moderators"],
  queue: ["Moderation queue", "15484440494356-Moderation-Queue"],
  growth: ["Growing your community", "15484256976148-Growing-your-community"],
  recurring: ["Scheduled and recurring posts", "15484443169556-Scheduled-and-Recurring-Posts"],
  welcome: ["Welcoming new members", "15484358732692-Welcoming-new-members"],
  insights: ["Mod Insights", "15484468824980-Mod-Insights"],
  guide: ["Community Guide", "29397982017300-Community-Guide"],
  posts: ["Keeping a community active", "15484360497812-Planting-seeds-aka-encouraging-and-maintaining-an-active-community"]
};

export type Section = {
  id: string;
  heading: string;
  body: string;
  items?: string[];
  example?: string;
  link?: { slug: string; label: string };
  reference?: keyof typeof references | "titles";
};

export type Guide = {
  slug: string;
  keyword: string;
  title: string;
  topic: string;
  description: string;
  answer: string;
  updated: string;
  sections: Section[];
  related: string[];
};

export function source(key: keyof typeof references | "titles") {
  if (key === "titles") return { publisher: "Google Search Central", label: "Title links in Search", href: "https://developers.google.com/search/docs/appearance/title-link" };
  const [label, path] = references[key];
  return { publisher: "Reddit Help", label, href: "https://support.reddithelp.com/hc/en-us/articles/" + path };
}

const originals: Guide[] = [
  {
    slug: "how-to-grow-a-subreddit",
    keyword: "how to grow a subreddit",
    title: "How to grow a subreddit from scratch",
    topic: "Getting started",
    updated: "2026-12-29",
    description: "A 30-day plan for Reddit moderators to find a niche, attract the first members, start conversations and measure organic subreddit growth.",
    answer: "Pick one audience with a shared problem. Show how you solve it, ask readers to share their own experience, and use their replies to plan your next post. Once there’s a useful conversation to join, share it where the rules allow.",
    sections: [
      {
        id: "niche",
        heading: "Days 1–3 · Who is your subreddit for?",
        body: "Imagine someone finding your community after a search. What would they be able to do here that they couldn’t do in a bigger subreddit? Write that answer into the first sentence of your community description. Name the topic and the constraint that makes your readers different.",
        example: "A group for renters growing food on shady balconies. Share a photo of your space, the hours of direct sun it gets and what you’d like to grow.",
        items: [
          "Read a few public discussions on the topic. Write down three questions people keep asking, in your own words.",
          "Choose a name and description that people familiar with the problem will recognize.",
          "Write a short welcome post with one easy question and one example of a useful reply."
        ],
        reference: "welcome"
      },
      {
        id: "first-posts",
        heading: "Days 4–7 · What should you post first?",
        body: "Give the first visitor something worth saving and a reason to reply. For the balcony group, a photo showing where the light falls at noon is more informative than a generic introduction. Explain what you tried and what surprised you.",
        items: [
          "Show a decision. Explain why you chose mint over tomatoes for a shaded spot.",
          "Ask a narrow question. Which herb survived your first month, and how much sun did it get?",
          "Share an update. Describe what happened after you moved the pot, even if the result was disappointing."
        ],
        reference: "posts"
      },
      {
        id: "discovery",
        heading: "Days 8–14 · Where can you find your first members?",
        body: "Find a conversation where your experience answers a real question. Give the answer in the thread. If the community welcomes relevant links and your discussion adds something useful, mention that you moderate it. Ask the moderators first when the promotion rules are unclear.",
        example: "For a thread on low light, share your actual light readings and what you planted. A link makes sense if it leads to a photo comparison that the answer alone can’t show.",
        reference: "growth"
      },
      {
        id: "repeat",
        heading: "Days 15–21 · How do you get repeat participation?",
        body: "Return to a question that attracted several different answers. Summarize the approaches people tried and invite an update. A weekly check-in works best when someone has time to read it and answer questions.",
        example: "Last week we compared pots that dry out too quickly. How often did you water this week, and which container held up best?"
      },
      {
        id: "review",
        heading: "Days 22–30 · What counts as growth?",
        body: "Compare two full weeks in Mod Insights. Look at visitors and new members alongside the questions that received a useful reply. Keep a note of special events, such as a popular crosspost, that could explain a spike. Use the first month to set a baseline for your community.",
        items: [
          "Few visits? Check whether your topic is clear from the description and post titles.",
          "Visits but few joins? Explain what the next discussion will cover and give it a date.",
          "New members but no replies? Ask for a single detail someone can share from experience."
        ],
        reference: "insights"
      }
    ],
    related: ["first-100-subreddit-members", "promote-your-subreddit", "subreddit-post-ideas"]
  },
  {
    slug: "get-more-subreddit-members",
    keyword: "how to get more subreddit members",
    title: "How to grow subreddit membership when visits are up",
    topic: "New members",
    updated: "2026-12-29",
    description: "Make the first visit count with a clear community description, an example welcome post and a simple way to check whether more visitors join.",
    answer: "Look at your community as a first-time visitor. Can someone tell who it’s for, see a useful conversation and find a reason to return? Start with the first missing piece and watch what happens over the next two weeks.",
    sections: [
      {
        id: "description",
        heading: "What makes people join a subreddit?",
        body: "A search result can answer a single question. A community earns a return visit by helping with the next decision too. For a group about repairing old cameras, someone who fixed a sticky shutter today might need help reading a light meter next week.",
        example: "We help first-time film camera owners diagnose faults with basic tools. Post the camera model, the symptom and a photo. Every Friday we compare repair costs.",
        reference: "growth"
      },
      {
        id: "welcome",
        heading: "What should a Reddit welcome post include?",
        body: "Write a short title that describes the first action. A title such as “New here? Tell us which camera you’re fixing” gives people a way into the conversation. Add links to the rules and a good example. Keep the first question easy enough for a beginner.",
        items: [
          "Open with one sentence on what the community helps with.",
          "Link to a solved question and point out what made it easy to answer.",
          "Explain how to ask for help and when someone is likely to read the thread."
        ],
        reference: "guide"
      },
      {
        id: "friction",
        heading: "Why do new members stay silent?",
        body: "Walk through submitting a post on a phone. Check the flair choices, posting requirements and examples. Then review the moderation queue. If several genuine first posts are waiting for the same missing detail, explain that detail before people submit.",
        example: "Instead of “Use the correct flair”, give an example such as “Choose Repair Help for a fault and Show & Tell for a finished repair.”",
        reference: "welcome"
      },
      {
        id: "test",
        heading: "How can you tell if the change helped?",
        body: "Write down your starting date and change one thing, such as the welcome post. Compare new joins, departures and the number of first questions that received an answer across two similar weeks. If one week included a large outside mention, give the change another week before drawing a conclusion."
      }
    ],
    related: ["subreddit-description", "subreddit-growth-metrics", "moderate-a-growing-subreddit"]
  },
  {
    slug: "promote-your-subreddit",
    keyword: "where to promote a subreddit",
    title: "Where to promote your subreddit without spamming",
    topic: "Discovery",
    updated: "2026-12-29",
    description: "Learn when to mention your community, how to ask moderators for permission and when a Reddit crosspost is useful to another group.",
    answer: "Start in communities that explicitly welcome recommendations or related discussions. Check the rules before sharing, explain your connection and give readers something useful in the post itself. Skip the link when the conversation works just as well without it.",
    sections: [
      {
        id: "audience",
        heading: "Where can I share a new subreddit?",
        body: "Match the destination to the specific discussion. Suppose your group compares accessible walking routes. A detailed account of a broken lift helps local commuters. A thread about choosing walking shoes probably has little use for it.",
        items: [
          "Try a community that invites new subreddit introductions. Read its current posting format first.",
          "Ask a related community’s moderators whether they maintain a list of useful groups.",
          "Share a practical resource in your own newsletter or on your website if the audience already follows that topic."
        ],
        reference: "growth"
      },
      {
        id: "permission",
        heading: "How do you ask moderators for permission?",
        body: "Use mod mail for a short, specific request. Include the actual resource and explain the benefit to their members. If the rules prohibit promotion or you don’t get permission, leave the link out.",
        example: "Hi, I moderate a local walking group. We checked the step-free entrances at six stations this weekend. Would a summary of the changes with a link to our route map be useful in your weekly transport thread?"
      },
      {
        id: "crossposting",
        heading: "When is crossposting a good idea?",
        body: "Crosspost only where reposts are welcome and the original discussion adds context. Check the title from the receiving community’s point of view. Include the city and the date of the route check so readers know immediately whether it affects them.",
        example: "“Step-free station entrances in Leeds checked this weekend” tells a local reader much more than “Come see our new community”.",
        reference: "posts"
      },
      {
        id: "follow-up",
        heading: "How often should you promote a subreddit?",
        body: "Let a new contribution determine the timing. Return when the map changes, someone asks for it or a moderator invites an update. Avoid unsolicited messages, copying the same post across groups or asking people to coordinate votes. Track whether visitors ask relevant follow-up questions and update the resource accordingly."
      }
    ],
    related: ["crosspost-on-reddit", "get-more-subreddit-members", "how-to-grow-a-subreddit"]
  },
  {
    slug: "subreddit-post-ideas",
    keyword: "subreddit post ideas",
    title: "12 Reddit post ideas for a quiet subreddit",
    topic: "Engagement",
    updated: "2026-12-29",
    description: "Use these discussion prompts, weekly threads and follow-up questions to increase subreddit engagement and help readers start conversations.",
    answer: "Make it easy to answer from experience. Ask for a single choice, a small win or a specific mistake. Share your own example first and follow up on a detail in the replies. These twelve prompts work across different community sizes.",
    sections: [
      {
        id: "first-comments",
        heading: "Which questions are easy for a beginner to answer?",
        body: "Start with a concrete situation that needs little background knowledge. Let readers answer in one sentence. A study group, for example, can ask about the last revision session instead of asking everyone to explain their whole routine.",
        items: [
          "What did you finish in the last 20 minutes you had to spare?",
          "Which term confused you when you first started, and what helped it click?",
          "You have one free hour tomorrow. What would you practice first?"
        ]
      },
      {
        id: "comparisons",
        heading: "How do you start a useful comparison?",
        body: "Include a constraint so people can explain a choice. Someone in a photography community might choose an older camera for a weekend hike and a heavier one for a studio session. The reasoning helps other readers apply the answer.",
        items: [
          "What would you borrow before buying, and what did you learn by trying it?",
          "Which free tool have you kept after testing a paid alternative?",
          "What would you change about your setup if you had to carry it all day?"
        ]
      },
      {
        id: "weekly-threads",
        heading: "What works in a recurring Reddit thread?",
        body: "Pick a question whose answer changes over time. Try one format for a few weeks and schedule it for a time when a moderator can reply. Retire a thread if it repeatedly gets in the way of more useful conversations.",
        items: [
          "Monday planning · What could get in the way of your goal this week?",
          "Midweek help · What have you tried twice and still can’t get working?",
          "Friday recap · Which piece of advice did you put into practice?"
        ],
        reference: "recurring"
      },
      {
        id: "follow-ups",
        heading: "How do you bring people back to a discussion?",
        body: "Read the previous thread before writing a follow-up. Summarize a disagreement or an unresolved question. Give enough context for someone new to join, and ask permission before featuring a member’s project or photos.",
        items: [
          "A month after switching, what do you miss about your old routine?",
          "Two fixes came up last week. Which one worked in a small space?",
          "What did the first version of our beginner guide leave out?"
        ],
        reference: "posts"
      }
    ],
    related: ["recurring-reddit-posts", "moderate-a-growing-subreddit", "subreddit-growth-metrics"]
  },
  {
    slug: "subreddit-growth-metrics",
    keyword: "subreddit growth metrics",
    title: "How to measure subreddit growth with Mod Insights",
    topic: "Analytics",
    updated: "2026-12-29",
    description: "Build a weekly Reddit analytics report using visitors, new members, departures and replies. Work through an example with real calculations.",
    answer: "Compare the same time periods for reach, membership and conversation. Record visitor counts, subtract departures from joins, and check how many member questions received a helpful reply. Together these measures tell you where to look next.",
    sections: [
      {
        id: "metrics",
        heading: "What can you see in Reddit Mod Insights?",
        body: "Open Insights in your moderation tools. Start with activity data for pageviews, unique visitors and changes in membership. Review reports and removals separately if a surge in activity also increased moderation work.",
        items: [
          "Pageviews count repeat views. A reader opening several threads can contribute several views.",
          "Use the unique visitor figure for the period Reddit displays. Adding daily unique visitors can count a returning reader more than once.",
          "Write down both joins and departures. A single net change can hide a large number of people leaving."
        ],
        reference: "insights"
      },
      {
        id: "calculation",
        heading: "How do you calculate subreddit growth rate?",
        body: "Subtract the starting member count from the ending count, divide by the starting count, then multiply by 100. When a community starts at zero, report the number of new members instead of a percentage.",
        example: "Example week · A community starts with 400 members. With 26 joins and 6 departures it ends at 420. Net growth is 20 members. The growth rate is 20 ÷ 400 × 100 = 5%."
      },
      {
        id: "answers",
        heading: "Are more members getting useful answers?",
        body: "For a support community, review a sample of questions posted early enough to have had 48 hours for a reply. Count a response when it offers a relevant suggestion or asks for a detail needed to solve the problem. Exclude automatic reminders. This is a manual check you can define for your own community.",
        example: "If 9 of 12 eligible questions received a useful answer within 48 hours, the answer rate is 75%. Read the three unanswered questions together. They may all need the same specialist."
      },
      {
        id: "weekly-report",
        heading: "What goes into a weekly growth report?",
        body: "Keep a short record that another moderator could reproduce. Compare complete weeks and mark anything unusual. One busy thread can explain a traffic jump without telling you whether those readers will return.",
        items: [
          "Period and context · Date range, events and outside mentions.",
          "Reach and membership · Pageviews, visitor counts with their time window, joins and departures.",
          "Conversation · Questions answered, recurring topics and one change to test next week."
        ]
      }
    ],
    related: ["subreddit-response-time", "get-more-subreddit-members", "subreddit-post-ideas"]
  },
  {
    slug: "moderate-a-growing-subreddit",
    keyword: "how to moderate a growing subreddit",
    title: "How to moderate a growing subreddit",
    topic: "Moderation",
    updated: "2026-12-29",
    description: "Write clear subreddit rules, review filtered posts and organize a moderator handoff so new members can get help as the community grows.",
    answer: "Find the most common reason a genuine post gets removed. Give members an example of how to fix it, review the queue regularly and agree on when another moderator should take a second look.",
    sections: [
      {
        id: "rules",
        heading: "How do you write clear subreddit rules?",
        body: "Collect a few recent borderline posts, remove identifying details and ask two moderators to apply the same rule. If they reach different decisions, rewrite the rule around something a reader can check before posting.",
        example: "For a laptop recommendation, include your budget, country and heaviest workload. “I have €700 in Spain and edit short videos” gives readers enough context to suggest a model."
      },
      {
        id: "queue",
        heading: "How can you reduce accidental removals?",
        body: "Review filtered posts alongside your current requirements. A new account can still ask a detailed question. When a filter catches useful posts, discuss whether a review step or a clearer posting prompt would handle that pattern better.",
        items: [
          "Read the submission as a newcomer would. Is the requirement visible before they post?",
          "Explain which detail was missing and how to request another review.",
          "Keep a count of restored posts by reason. Check the same categories after a rule change."
        ],
        reference: "welcome"
      },
      {
        id: "handoff",
        heading: "What should a moderator handoff include?",
        body: "Keep pending decisions in a private team space. Record the relevant rule, what has already happened and what still needs a decision. Link to the queue item instead of copying personal details into a second system.",
        example: "Two buying guides contain affiliate links. Both are awaiting review under the promotion rule. Please check whether the authors disclosed the relationship before approving either post."
      },
      {
        id: "support",
        heading: "When do you need another moderator?",
        body: "Look for a recurring gap in coverage. If unanswered reports regularly pile up on weekends, write down the time commitment and the type of decisions involved before recruiting. Review the team’s workload after a trial period and adjust the schedule.",
        reference: "insights"
      }
    ],
    related: ["subreddit-rules", "subreddit-post-ideas", "get-more-subreddit-members"]
  },
];

export const guides: Guide[] = [
  ...foundations,
  ...onboarding,
  ...discovery,
  ...communities,
  ...planning,
  ...participation,
  ...retention,
  ...moderation,
  ...analytics,
  ...reporting,
  ...originals
];

export function getGuide(slug: string) {
  return guides.find(guide => guide.slug === slug);
}
