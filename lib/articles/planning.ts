import type { Guide } from "../guides";

export const planning: Guide[] = [
  {
    "slug": "subreddit-content-calendar",
    "keyword": "subreddit content calendar",
    "title": "Build a four-week subreddit content calendar",
    "topic": "Content planning",
    "updated": "2026-12-29",
    "description": "Plan a month of Reddit discussions with a sample calendar, ownership notes and a weekly review that leaves room for posts from members.",
    "answer": "Plan one conversation at a time, then connect each week to the last. Keep a slot for an unexpected member question. A useful calendar tells the moderator what to publish, who will respond and what to do if the topic is already active.",
    "sections": [
      {
        "id": "what-should-go-in-the-planning-sheet",
        "heading": "What should go in the planning sheet?",
        "body": "Make a row for each planned thread. Give it a working title, a reader need, an owner, a response window and a reason to skip it. A date alone encourages the team to publish whatever was planned even when someone else has just started an excellent discussion on the same subject."
      },
      {
        "id": "try-this-month-in-a-beginner-running-community",
        "heading": "Try this month in a beginner running community",
        "reference": "posts",
        "body": "Pick one decision that can develop across several weeks. For this example the theme is fitting a hobby into an irregular schedule. Each post can stand alone, and a returning reader can compare what changed over the month.",
        "items": [
          "Week one — ask which part of the day people can reliably keep free.",
          "Week two — compare two real schedules shared with consent, including what fell through.",
          "Week three — invite readers to describe a small adjustment that survived a busy day.",
          "Week four — summarize the trade-offs and ask which problem still needs attention."
        ]
      },
      {
        "id": "who-follows-up-when-a-post-goes-live",
        "heading": "Who follows up when a post goes live?",
        "body": "Assign someone who can read the first replies. Add a note about likely follow-ups and what information you need permission to reuse. If nobody has time to respond, move a time-sensitive prompt or convert it into a reference post.",
        "example": "Thursday evening, owner Sam. Ask how shift workers protect a regular time slot. If an active member thread already covers the question, join that discussion and cancel the scheduled prompt.",
        "link": {
          "slug": "recurring-reddit-posts",
          "label": "Set up a recurring discussion with a named owner"
        }
      },
      {
        "id": "how-do-you-plan-the-following-month",
        "heading": "How do you plan the following month?",
        "body": "Highlight questions members asked that were missing from the original calendar. Give one of those questions the first open slot. Drop a planned format if it repeatedly needs a moderator to keep it alive. Keep a brief note explaining the change so another moderator can pick up the calendar without guessing."
      },
      {
        "id": "how-do-you-recover-a-missed-week",
        "heading": "How do you recover a missed week?",
        "body": "Look at whether the next post depends on the missing one. If so, combine the minimum background and a single new question in one thread. Otherwise skip the missed slot. Publishing several overdue prompts on the same day divides the available replies and makes the planned comparison harder to interpret."
      }
    ],
    "related": [
      "subreddit-posting-frequency",
      "subreddit-post-ideas",
      "test-reddit-content"
    ]
  },
  {
    "slug": "subreddit-posting-frequency",
    "keyword": "how often to post in a subreddit",
    "title": "How often should moderators post in a subreddit?",
    "topic": "Content planning",
    "updated": "2026-12-29",
    "description": "Set a sustainable Reddit posting frequency by comparing member activity, unanswered threads and the time your team can spend replying.",
    "answer": "Post often enough to give readers an active conversation and slowly enough for members to answer each other. Start with a schedule your team can actually support, then add or remove a slot based on what happens to existing discussions.",
    "sections": [
      {
        "id": "how-do-you-establish-a-baseline",
        "heading": "How do you establish a baseline?",
        "reference": "posts",
        "body": "Read the newest posts from the last two complete weeks. Mark which ones members started and which ones moderators started. Next to each, note when the first useful reply arrived. A group with three active conversations and one quiet day may need a different intervention from a group with fifteen unanswered questions."
      },
      {
        "id": "what-cadence-should-a-new-group-try",
        "heading": "What cadence should a new group try?",
        "body": "As a small experiment, try two moderator threads per week with a few days between them. Make one a worked example and the other a question that draws on it. Save time for comments on member posts. If the group revolves around daily events, choose a smaller observation window that matches that rhythm.",
        "example": "For a sketching community, share a ten-minute drawing on Tuesday and ask how members simplified a difficult shape on Friday. Reserve Wednesday for responding to individual sketches."
      },
      {
        "id": "when-should-you-reduce-the-number-of-posts",
        "heading": "When should you reduce the number of posts?",
        "body": "Watch for an increasing share of unanswered questions and for members posting a useful contribution just before it disappears under a scheduled series. Move or pause one moderator thread. Track whether other discussions receive more attention during the freed slot.",
        "items": [
          "Check whether the same few volunteers are answering everything.",
          "Look for two recurring threads that invite nearly identical replies.",
          "Ask whether readers need more time to complete the activity."
        ],
        "link": {
          "slug": "subreddit-response-time",
          "label": "Measure how long questions wait for a useful reply"
        }
      },
      {
        "id": "when-should-you-add-a-slot",
        "heading": "When should you add a slot?",
        "body": "Look for a specific unmet need. If questions about tools consistently interrupt the critique thread, try a separate equipment discussion for a few cycles. Keep it if it helps both groups get useful replies. Record the reason for adding it and set a review date so the calendar can shrink again."
      },
      {
        "id": "do-member-posts-count-toward-the-schedule",
        "heading": "Do member posts count toward the schedule?",
        "body": "Count them when deciding whether an audience has room for another discussion. Keep member contributions separate in your planning sheet so you can see which topics now sustain themselves. For example, when members start a Sunday meal-planning thread on their own, the moderator can offer help there and release the scheduled slot."
      }
    ],
    "related": [
      "subreddit-content-calendar",
      "best-time-to-post",
      "subreddit-growth-stalled"
    ]
  },
  {
    "slug": "best-time-to-post",
    "keyword": "best time to post on Reddit",
    "title": "How to find the best time to post on Reddit for your audience",
    "topic": "Content planning",
    "updated": "2026-12-29",
    "description": "Test two posting windows in your own subreddit while accounting for time zones, topic differences, response quality and unusual events.",
    "answer": "The best posting window depends on who you want to reach and when someone can respond. Compare similar threads in two plausible time slots over several weeks. Judge them at the same age using a measure that matches the purpose of the post.",
    "sections": [
      {
        "id": "which-time-zones-matter",
        "heading": "Which time zones matter?",
        "body": "Start with the nature of the discussion. A city cycling group may need a route update before the morning commute. An international book club can leave a discussion open across several evenings. Use a voluntary broad time-window question if you lack context. Avoid asking for exact locations or work schedules."
      },
      {
        "id": "set-up-a-fair-comparison",
        "heading": "Set up a fair comparison",
        "body": "Choose one recurring format and two candidate windows. Keep the weekday and effort required to answer similar. Alternate the order to avoid giving one slot every early or late week. Record the time zone next to each timestamp, especially around daylight saving changes.",
        "example": "Example schedule for a monthly test with a weekly discussion in London. Ask a new but comparable question each Wednesday at 12 pm, 7 pm, 7 pm and 12 pm local time respectively.",
        "link": {
          "slug": "test-reddit-content",
          "label": "Write a test plan that separates timing from format"
        }
      },
      {
        "id": "what-should-you-count-after-posting",
        "heading": "What should you count after posting?",
        "reference": "poststats",
        "body": "Read the post at a fixed age, such as 24 hours. Note views, the number of distinct people offering a relevant answer and the time to the first helpful reply. Moderator reminders can inflate raw comment counts. Mark them separately if the goal is member conversation.",
        "items": [
          "Count top-level answers consistently across all four threads.",
          "Record external mentions that might bring unusual traffic.",
          "Flag a missed response window or a moderation delay."
        ]
      },
      {
        "id": "what-if-both-times-appear-to-work",
        "heading": "What if both times appear to work?",
        "body": "Choose the window that makes the discussion easier to host. A modest difference based on four examples may disappear as topics change. Repeat the comparison during a normal month if one week included a holiday. For an audience split across continents, consider alternating times and publishing the schedule in advance."
      },
      {
        "id": "can-you-test-posting-times-with-very-few-replies",
        "heading": "Can you test posting times with very few replies?",
        "body": "Start with availability. Choose the slot when a moderator can answer the first question and a few regulars have said they can participate. Run several useful discussions in that window before changing it. If most posts still receive zero replies, investigate whether the topic and effort required are limiting participation before comparing hours."
      }
    ],
    "related": [
      "subreddit-posting-frequency",
      "reddit-post-insights",
      "subreddit-growth-metrics"
    ]
  },
  {
    "slug": "reddit-post-titles",
    "keyword": "how to write Reddit post titles",
    "title": "How to write Reddit post titles that attract useful replies",
    "topic": "Content planning",
    "updated": "2026-12-29",
    "description": "Rewrite five vague Reddit titles into specific questions, comparisons and updates that help the right community members recognize a post they can answer.",
    "answer": "Name the subject and the decision a reader can help with. Add one constraint that would change their advice. Keep the evidence, backstory and secondary questions in the body so the title still makes sense when someone scans the feed.",
    "sections": [
      {
        "id": "what-does-a-reader-need-before-opening-the-thread",
        "heading": "What does a reader need before opening the thread?",
        "body": "Think about the person most likely to know the answer. A bicycle mechanic might recognize a symptom under load. A commuter might know whether a particular rack fits a train. The word “help” alone gives neither person a reason to pause. Write down the fact that would make the right reader think, “I’ve dealt with that.”"
      },
      {
        "id": "five-title-rewrites-for-different-purposes",
        "heading": "Five title rewrites for different purposes",
        "body": "Start by naming the kind of reply you need. These examples show how a similar amount of space can serve a troubleshooting question, a comparison or a useful update.",
        "items": [
          "“Any ideas?” becomes “Why does my rear brake squeal only after rain?”",
          "“Which one?” becomes “Pannier or backpack for a train commute with three flights of stairs?”",
          "“My new setup” becomes “How I fit a repair kit under a narrow saddle”.",
          "“Update!” becomes “The loose rack bolt was causing the click on hills”.",
          "“Thoughts on this?” becomes “Can this folding basket clear a front light mounted here?”"
        ]
      },
      {
        "id": "which-details-can-move-into-the-body",
        "heading": "Which details can move into the body?",
        "reference": "posts",
        "body": "Read the title without its photo. If the problem disappears, describe the visible clue in words. Keep model numbers when compatibility matters. Move the full list of tools, failed attempts and background into the post. Check any subreddit-specific title rules before sharing a template with newcomers.",
        "link": {
          "slug": "reddit-photo-prompts",
          "label": "Pair a descriptive title with a useful comparison photo"
        }
      },
      {
        "id": "how-do-you-know-the-title-worked",
        "heading": "How do you know the title worked?",
        "body": "Read the first few substantive replies. If every response asks the same clarifying question, the missing detail belongs in your next title or opening sentence. Save strong examples in the posting guide with the authors’ consent. Avoid repeatedly submitting the same discussion just to compare headlines."
      },
      {
        "id": "should-an-update-reuse-the-original-headline",
        "heading": "Should an update reuse the original headline?",
        "body": "Keep the recognizable subject and add the outcome. Someone searching for the original brake problem should immediately recognize the follow-up. “Brake squeal after rain disappeared after cleaning the rotor” makes the result visible. Link the earlier thread for context and describe any other changes that make the explanation uncertain."
      }
    ],
    "related": [
      "subreddit-seo",
      "reddit-search-discovery",
      "subreddit-post-ideas"
    ]
  },
  {
    "slug": "recurring-reddit-posts",
    "keyword": "recurring Reddit posts",
    "title": "How to schedule recurring Reddit posts that stay relevant",
    "topic": "Content planning",
    "updated": "2026-12-29",
    "description": "Set up a recurring subreddit thread, choose a useful interval and keep old prompts, broken links and unattended questions out of the rotation.",
    "answer": "A recurring post works when the question stays useful and the answer changes with time. Choose one format, name the moderator who will check replies and decide in advance when to review the schedule.",
    "sections": [
      {
        "id": "which-discussions-deserve-a-repeat-slot",
        "heading": "Which discussions deserve a repeat slot?",
        "body": "Consider the time members need to produce a new answer. A weekend plans thread has a natural weekly cycle. A furniture restoration update may need a month between photos. A troubleshooting announcement tied to one software release probably needs a single publication and a later correction."
      },
      {
        "id": "how-do-you-set-up-a-recurring-thread",
        "heading": "How do you set up a recurring thread?",
        "reference": "recurring",
        "body": "With the appropriate post management permissions, prepare a supported post and open the scheduling controls in Reddit’s posting flow. Check the first date, time zone and repeat interval. Review who will appear as the author and how the post will be presented. Check the scheduled list after saving to avoid accidentally creating two copies.",
        "items": [
          "Use a title that still makes sense when the next edition runs.",
          "Remove links to discussions that will be closed by then.",
          "Give readers one action they can complete in the thread."
        ]
      },
      {
        "id": "what-should-happen-after-publication",
        "heading": "What should happen after publication?",
        "body": "Open the first scheduled edition as a regular reader would. Check the date and destination links. Add a genuine first response if it helps explain the format. If readers keep posting in the previous edition, leave a clear route to the new one and update any permanent links.",
        "example": "For a weekly repair bench, ask what is currently apart on the workbench and what part is missing. Have a moderator return the next morning to collect unresolved parts questions.",
        "link": {
          "slug": "reddit-megathreads",
          "label": "Decide when the discussion needs a dedicated megathread"
        }
      },
      {
        "id": "when-should-you-retire-a-scheduled-post",
        "heading": "When should you retire a scheduled post?",
        "body": "Review a few cycles together. Check whether questions receive thoughtful replies and whether the thread displaces active member discussions. Pause an edition if the premise no longer fits. Tell regulars where to continue and remove the future recurrence from the schedule. Check the following cycle to confirm the change took effect."
      },
      {
        "id": "what-if-the-volunteer-who-owns-a-series-leaves",
        "heading": "What if the volunteer who owns a series leaves?",
        "body": "Ask another moderator to review the upcoming schedule, publishing identity and links before the next edition. If nobody can handle replies, pause the series and leave a brief note in the last active thread. Keep an outline of the routine in the team workspace so a replacement can restart it later."
      }
    ],
    "related": [
      "subreddit-content-calendar",
      "subreddit-post-ideas",
      "subreddit-retention"
    ]
  }
];
