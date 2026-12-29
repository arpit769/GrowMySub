import type { Guide } from "../guides";

export const analytics: Guide[] = [
  {
    "slug": "subreddit-audit",
    "keyword": "subreddit growth audit",
    "title": "Run a subreddit growth audit in one hour",
    "topic": "Analytics",
    "updated": "2026-12-29",
    "description": "Use a timed audit to review discovery, first impressions, unanswered questions and moderator workload. Finish with one change you can measure.",
    "answer": "Follow the path of someone finding the community, deciding whether to join and asking for help. At each step, record one observable obstacle. Choose a single fix that the team can make and check within the next two weeks.",
    "sections": [
      {
        "id": "first-10-minutes-can-a-newcomer-find-the-right-page",
        "heading": "First 10 minutes · Can a newcomer find the right page?",
        "body": "Start from a public post on a phone. Try to find the purpose of the community, the rules and one example of an allowed submission. Note the first unclear label or inaccessible resource. Repeat from the homepage. A path that works for moderators can still fail for an ordinary reader.",
        "link": {
          "slug": "subreddit-sidebar",
          "label": "Prioritize the links people need on a first visit"
        }
      },
      {
        "id": "next-15-minutes-where-do-readers-stop",
        "heading": "Next 15 minutes · Where do readers stop?",
        "reference": "insights",
        "body": "Open two comparable periods in Mod Insights. Record the traffic measures with their exact time windows, new joins and departures. Flag outside mentions and special events. If visits climbed while joins stayed flat, read the pages that attracted visitors. A specific answer may have met a one-time need."
      },
      {
        "id": "next-20-minutes-what-happens-to-questions",
        "heading": "Next 20 minutes · What happens to questions?",
        "body": "Review ten consecutive eligible questions old enough to have received an answer. For each, mark whether a relevant person responded, whether the original author supplied the necessary detail and whether the same obstacle appeared elsewhere.",
        "items": [
          "Find one example where a newcomer got useful help quickly.",
          "Find one question that waited longer than expected.",
          "Check the review queue for genuine submissions missing from the public sample."
        ]
      },
      {
        "id": "final-15-minutes-which-change-earns-a-trial",
        "heading": "Final 15 minutes · Which change earns a trial?",
        "body": "Write an action with an owner, a comparison date and a condition that would make you reverse it. Prefer a repair that improves a real member experience. An audit with ten simultaneous changes makes it hard to learn which one helped.",
        "example": "“Six of ten advice posts omitted a budget. Alex will add a budget example on Monday. We’ll review the next ten eligible requests and check whether fewer people need to be asked twice.”"
      },
      {
        "id": "what-if-the-team-has-only-fifteen-minutes",
        "heading": "What if the team has only fifteen minutes?",
        "body": "Choose one member journey, such as submitting a first question. Spend five minutes tracing it on mobile, five minutes reviewing three recent examples and five minutes assigning a fix. Record which areas you skipped so the next reviewer can cover them instead of repeating the same quick check."
      }
    ],
    "related": [
      "subreddit-description",
      "subreddit-growth-stalled",
      "subreddit-report-template"
    ]
  },
  {
    "slug": "subreddit-response-time",
    "keyword": "subreddit response time",
    "title": "How to measure response time in a help subreddit",
    "topic": "Analytics",
    "updated": "2026-12-29",
    "description": "Calculate median time to a first useful reply, account for unanswered questions and choose better moderation coverage with a sample worksheet.",
    "answer": "Measure the time from a question’s public appearance to its first useful response. Report the number still unanswered after a fixed window alongside the median. Otherwise a quick answer to a few easy posts can hide a long wait for everyone else.",
    "sections": [
      {
        "id": "what-counts-as-a-useful-reply",
        "heading": "What counts as a useful reply?",
        "body": "Agree on a definition before sampling. A concrete suggestion, a relevant reference or a necessary diagnostic question can move the discussion forward. An automated welcome, a joke or a request to follow the rules usually does little to solve the problem. Ask two reviewers to classify the same five examples."
      },
      {
        "id": "how-do-you-handle-delayed-approvals",
        "heading": "How do you handle delayed approvals?",
        "reference": "queue",
        "body": "Choose whether you are measuring the member’s entire wait or the community’s opportunity to respond. For the first, record submission time. For the second, use the time the post became public when available. Keep the review delay separate. If you cannot establish a reliable timestamp, flag the record instead of inventing one.",
        "link": {
          "slug": "recruit-reddit-moderators",
          "label": "Check whether queue delays point to a coverage gap"
        }
      },
      {
        "id": "calculate-the-median-and-the-unanswered-share",
        "heading": "Calculate the median and the unanswered share",
        "body": "Take questions from a full week and give every question the same 48 hours of observation. Keep times in one unit and sort the answered cases. For an odd number, choose the middle duration. For an even number, average the two middle durations.",
        "example": "Seven example questions receive useful replies after 10, 25, 40, 90 and 180 minutes, with two still unanswered at 48 hours. The median among answered questions is 40 minutes. The unanswered share is 2 of 7, about 29%."
      },
      {
        "id": "where-should-the-team-intervene",
        "heading": "Where should the team intervene?",
        "body": "Read the unanswered questions before expanding coverage. If they all require a rare part number, a reference guide might help. If ordinary questions wait every Saturday, try a volunteer check-in during that gap. Compare the unanswered share and typical wait again. A faster median alongside more ignored questions is a reason to inspect the sample."
      },
      {
        "id": "how-do-you-report-a-question-that-was-reopened",
        "heading": "How do you report a question that was reopened?",
        "body": "Keep the first useful response time unchanged. Track resolution and reopening separately, since a prompt answer can still fail to solve the problem. If the same question appears in multiple threads, identify which one you count and document how you handled duplicates before comparing weeks."
      }
    ],
    "related": [
      "host-reddit-ama",
      "first-comment",
      "subreddit-growth-metrics"
    ]
  },
  {
    "slug": "reddit-post-insights",
    "keyword": "Reddit post insights",
    "title": "How to read Reddit post insights beyond views",
    "topic": "Analytics",
    "updated": "2026-12-29",
    "description": "Interpret views, comments and shares for different kinds of Reddit posts. Work through an example comparing a resource with a discussion thread.",
    "answer": "Start with the job of the post. A reference may help readers without generating many replies. A question succeeds when it attracts useful answers. Compare posts with similar purposes and record their metrics at a consistent age.",
    "sections": [
      {
        "id": "where-can-moderators-see-post-performance",
        "heading": "Where can moderators see post performance?",
        "reference": "poststats",
        "body": "Open the insights available for a post in your community. Review the displayed views, comments and sharing activity. Record when you took the reading. A view count alone does not identify distinct readers or show who later subscribed. Keep community-level membership changes in a separate column."
      },
      {
        "id": "how-do-you-compare-two-posts-fairly",
        "heading": "How do you compare two posts fairly?",
        "body": "Choose an observation window, such as the first 24 hours. Separate announcements from questions and note whether a post was highlighted or shared by another group. Count substantive answers manually if the discussion includes automatic replies or a long exchange between two people.",
        "example": "Illustrative comparison at 24 hours. A camera buying guide receives 1,200 views and 6 comments. A lens troubleshooting question receives 300 views and 9 comments. Their comment counts per 100 views are 0.5 and 3 respectively."
      },
      {
        "id": "does-a-higher-comment-rate-mean-better-content",
        "heading": "Does a higher comment rate mean better content?",
        "body": "Read the comments. The lens thread could be a single argument or nine independent suggestions. The buying guide might become a reference that members link to for months. A rate helps you spot differences worth reading. It cannot establish why they happened.",
        "items": [
          "For a guide, look for later references and reported corrections.",
          "For a question, check whether someone solved the problem.",
          "For an event notice, inspect registration or attendance using permitted aggregate information."
        ],
        "link": {
          "slug": "test-reddit-content",
          "label": "Compare formats with a small controlled editorial test"
        }
      },
      {
        "id": "what-belongs-in-the-next-post",
        "heading": "What belongs in the next post?",
        "body": "Find the question the original post did not answer. A buying guide might cover image quality but ignore repair costs. Write a focused follow-up on that issue and link it from the earlier discussion when appropriate. Keep a note about what changed so later comparisons have context."
      },
      {
        "id": "what-if-a-post-was-shared-outside-reddit",
        "heading": "What if a post was shared outside Reddit?",
        "body": "Add the date and source of the mention if you know them. Compare performance before and after the mention only when you have observations from both periods. Keep the post in the overall record, but show what a typical week looks like without the outlier as well."
      }
    ],
    "related": [
      "best-time-to-post",
      "reddit-post-titles",
      "viral-reddit-post"
    ]
  },
  {
    "slug": "subreddit-churn",
    "keyword": "subreddit churn rate",
    "title": "How to interpret subreddit churn and member departures",
    "topic": "Analytics",
    "updated": "2026-12-29",
    "description": "Estimate member losses from Reddit activity data and distinguish a busy acquisition week from a real retention problem.",
    "answer": "Track departures alongside new joins and the starting size of your subreddit. Divide departures by the starting member count for a simple loss ratio. Treat it as an approximation because some people may join and leave within the same reporting period.",
    "sections": [
      {
        "id": "what-does-the-calculation-tell-you",
        "heading": "What does the calculation tell you?",
        "reference": "insights",
        "body": "Use one consistent period and record its boundaries. Take the starting count from a reliable record, then collect joins and departures for the same interval. When the starting count is zero or unavailable, report counts only. Avoid dividing by a rounded public display if a precise figure matters.",
        "example": "Example week. Start with 800 members, gain 50 and lose 24. The loss ratio is 24 ÷ 800 × 100 = 3%. The net gain is 26. The aggregate figures cannot tell you how many of those 24 were there on day one."
      },
      {
        "id": "why-can-a-growing-subreddit-still-lose-people",
        "heading": "Why can a growing subreddit still lose people?",
        "body": "A large external mention can attract people with different expectations. Some may leave once the event ends. A policy change can also change who wants to participate. Match the dates to your announcement log without concluding that the closest event caused every departure."
      },
      {
        "id": "what-should-you-investigate-first",
        "heading": "What should you investigate first?",
        "body": "Compare similar periods, including several ordinary weeks. Look at the topics promoted outside the community and the discussions visible to a new reader after arrival. Read voluntary feedback and look for specific mismatches you can address.",
        "items": [
          "Did an event promise ongoing coverage that the group cannot provide?",
          "Did a weekly feature stop without an explanation?",
          "Did a rule change make familiar contributions harder to submit?"
        ],
        "link": {
          "slug": "subreddit-feedback",
          "label": "Invite feedback without pressuring people who left"
        }
      },
      {
        "id": "how-can-you-improve-the-return-experience",
        "heading": "How can you improve the return experience?",
        "body": "Correct the public description if a popular post gave visitors an incomplete impression. Explain the future schedule in the event recap. Check whether repeat contributions and voluntary feedback change over the next few cycles. Avoid trying to identify or contact individuals who unsubscribed."
      },
      {
        "id": "can-you-estimate-retention-by-subtracting-churn-from-100",
        "heading": "Can you estimate retention by subtracting churn from 100%?",
        "body": "Only when departures correspond to the same starting group and period. An aggregate departure count can include people who joined during the interval. In the example above, calling 97% the confirmed retention rate would overstate what you know. Label the calculation as a loss ratio and explain the missing detail."
      }
    ],
    "related": [
      "subreddit-retention",
      "subreddit-growth-stalled",
      "subreddit-growth-metrics"
    ]
  },
  {
    "slug": "subreddit-growth-stalled",
    "keyword": "why is my subreddit not growing",
    "title": "Why is my subreddit not growing? A troubleshooting guide",
    "topic": "Analytics",
    "updated": "2026-12-29",
    "description": "Diagnose a stalled Reddit community by separating low discovery, weak joining activity, lost members and unanswered posts before changing your strategy.",
    "answer": "A flat member count can mean few people found the community or that new members replaced an equal number of departures. Separate those cases first. Then follow the reader’s path until you find an obstacle you can actually reproduce.",
    "sections": [
      {
        "id": "are-fewer-people-finding-the-community",
        "heading": "Are fewer people finding the community?",
        "reference": "insights",
        "body": "Compare the same length of time across several normal periods. Check for a large mention in the earlier period, a seasonal change or a drop in the number of useful public posts. Open a few recent threads as an ordinary visitor. If the content is useful but hard to find, review the words in the titles and community description.",
        "link": {
          "slug": "reddit-search-discovery",
          "label": "Test discovery through an exact name and a topic search"
        }
      },
      {
        "id": "are-people-visiting-without-joining",
        "heading": "Are people visiting without joining?",
        "body": "Look at the specific threads attracting attention. A one-time answer about a train cancellation may reach thousands of people with little interest in regular transport discussions. Show the next useful service where it is relevant. A link to a regularly maintained disruption tracker might help these readers more than a generic invitation."
      },
      {
        "id": "are-joins-being-canceled-out-by-departures",
        "heading": "Are joins being canceled out by departures?",
        "body": "Write the two numbers side by side. A group that gains and loses two people has a different issue from one that gains and loses two hundred. Compare the timing with changes in subject matter, moderation or posting frequency. Invite feedback about a specific change.",
        "example": "Two fictional groups end a week at 500 members. One had no joins or exits. The other gained 35 and lost 35. The first needs a discovery check. The second needs a look at expectations and repeat visits."
      },
      {
        "id": "is-the-obstacle-inside-the-discussion",
        "heading": "Is the obstacle inside the discussion?",
        "body": "Read recent questions that received no useful answer. Some may be missing an essential detail. Others may have waited for approval until the topic expired. Repair one recurring issue and note the expected result. Review it after a complete cycle before starting a new campaign or changing several settings at once."
      },
      {
        "id": "how-long-should-you-wait-before-judging-a-fix",
        "heading": "How long should you wait before judging a fix?",
        "body": "Match the observation period to the activity. A monthly project needs at least another edition before you can compare outcomes. For a busy help forum, compare the next group of eligible questions with a similar earlier group. Decide what would count as improvement before reading the new results."
      }
    ],
    "related": [
      "revive-a-subreddit",
      "subreddit-audit",
      "seasonal-subreddit-growth",
      "viral-reddit-post"
    ]
  }
];
