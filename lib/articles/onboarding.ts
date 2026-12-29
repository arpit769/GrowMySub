import type { Guide } from "../guides";

export const onboarding: Guide[] = [
  {
    "slug": "subreddit-welcome-post",
    "keyword": "subreddit welcome post template",
    "title": "A subreddit welcome post template people can reply to",
    "topic": "New members",
    "updated": "2026-12-29",
    "description": "Use this editable Reddit welcome thread for a new community. Adapt the opening question, share an example response and keep the post useful as your group grows.",
    "answer": "Give a newcomer one small thing to do in the welcome thread. A question about a recent choice is easier to answer than a request for a full introduction. Include your own short reply so the next person can see how much detail is welcome.",
    "sections": [
      {
        "id": "what-belongs-above-the-fold",
        "heading": "What belongs above the fold?",
        "reference": "welcome",
        "body": "Start with a friendly sentence that confirms where the reader has landed. Then put the question on its own line. A newcomer should be able to respond without reading the history of the subreddit, disclosing their identity or opening a separate rules document just to understand the prompt."
      },
      {
        "id": "adapt-this-template-to-your-topic",
        "heading": "Adapt this template to your topic",
        "body": "Replace each bracket with the words you use in regular discussions. Link directly to a useful example. Check that a reader can open it with ordinary member permissions. Keep the request to a single decision even when the community covers several subjects.",
        "example": "Welcome to [community]. We help [audience] with [task]. What’s one thing you’re trying this week? A sentence is plenty. If you want detailed help, see [example thread] and include [relevant detail] in a new post. You can reach the moderators through mod mail."
      },
      {
        "id": "write-the-first-response-yourself",
        "heading": "Write the first response yourself",
        "body": "In a meal-prep group, a moderator could write, “I’m trying to pack a lunch that still tastes good cold after a long commute. Has anyone tried rice paper rolls?” Another reader can answer with an ingredient or a packing tip. Neither person needs to write a biography.",
        "link": {
          "slug": "first-comment",
          "label": "Write a follow-up that helps the next person join in"
        }
      },
      {
        "id": "when-should-you-refresh-the-welcome-thread",
        "heading": "When should you refresh the welcome thread?",
        "body": "Check whether active conversations are getting buried or whether the examples are out of date. A small group may benefit from a single ongoing thread. A busy group may need a fresh one each month. Finish the old thread with a link to the new one and return to any introductions that still need a reply."
      },
      {
        "id": "should-everyone-introduce-themselves",
        "heading": "Should everyone introduce themselves?",
        "body": "Let people read first. Give them the option of asking a simple question without a public introduction. In communities where someone’s work or location could identify them, use a prompt about the task itself. “Which step would you like to practice?” gives the group a way to help without collecting personal histories."
      }
    ],
    "related": [
      "reddit-community-guide",
      "get-more-subreddit-members",
      "subreddit-retention"
    ]
  },
  {
    "slug": "reddit-community-guide",
    "keyword": "Reddit Community Guide setup",
    "title": "How to set up Reddit’s Community Guide for new members",
    "topic": "New members",
    "updated": "2026-12-29",
    "description": "Design a short onboarding path for your subreddit with a welcome message, useful resource links and a first action that fits on mobile.",
    "answer": "Use the Community Guide to help a new member make a decision. Pick the first action you want them to take, write a welcome message that explains it and select resources that remove the most common obstacles along the way.",
    "sections": [
      {
        "id": "what-should-a-member-do-first",
        "heading": "What should a member do first?",
        "reference": "guide",
        "body": "Read recent mod mail and identify the first point where people get stuck. Suppose a crochet group receives questions about patterns, yarn substitutions and how to share a finished piece. A guide that points everyone at an alphabetical directory leaves the same decision unresolved. Start with a small menu of tasks.",
        "example": "“Looking for a pattern? Start with our free pattern list. Stuck on a stitch? Open the help example before posting a photo. Finished your first project? Share it in the weekend thread.”"
      },
      {
        "id": "choose-destinations-that-survive-a-busy-week",
        "heading": "Choose destinations that survive a busy week",
        "body": "Open the guide controls in your moderation tools. Add the welcome text and use the resource links available in your community. Check the destination of every link before enabling the experience. Choose stable pages or a maintained index for recurring events.",
        "items": [
          "A help example should show the information someone needs to provide.",
          "A resource page should identify who maintains it.",
          "A route to the latest thread needs an owner when threads rotate."
        ],
        "link": {
          "slug": "subreddit-wiki",
          "label": "Build a small wiki that keeps these links current"
        }
      },
      {
        "id": "how-can-you-test-the-guide-on-a-phone",
        "heading": "How can you test the guide on a phone?",
        "body": "Ask a willing new member to find the right place for a stitch question using the guide. Let them talk through their choice without giving hints. If they select the pattern list first, change the labels to describe the action more clearly. Test the destination as well as the tap."
      },
      {
        "id": "what-belongs-outside-the-guide",
        "heading": "What belongs outside the guide?",
        "body": "Keep detailed enforcement notes in the team’s private workspace. Put longer explanations on a public reference page. Review misplaced posts after the change. If members reach the correct thread but still omit key information, revise the example in that thread before adding another link."
      },
      {
        "id": "how-should-returning-members-use-these-resources",
        "heading": "How should returning members use these resources?",
        "body": "Mirror essential links in a stable public reference that returning members can reach without repeating the joining experience. Have a volunteer check that the same help thread appears in both places. Keep a short list of locations to update when a resource moves so an older shortcut does not lead to a closed thread."
      }
    ],
    "related": [
      "subreddit-welcome-post",
      "subreddit-sidebar",
      "repeat-questions"
    ]
  },
  {
    "slug": "subreddit-post-flair",
    "keyword": "subreddit post flair categories",
    "title": "Subreddit post flair categories that make threads easier to find",
    "topic": "Getting started",
    "updated": "2026-12-29",
    "description": "Sort Reddit posts by reader intent, choose useful flair names and test ambiguous cases before making any category required.",
    "answer": "Start with the job a reader needs a post to do. A short set such as Help, Review, Project and Discussion gives people a reason to filter the feed. Build the categories from real posts so that each has a clear use.",
    "sections": [
      {
        "id": "how-many-labels-do-you-need",
        "heading": "How many labels do you need?",
        "reference": "flair",
        "body": "Take the last 30 eligible posts or the full first week of a smaller group. Copy the titles into a private worksheet without usernames. Give each post one provisional label. Circle the ones that seem to fit two labels equally well. Those disagreements are more informative than the total number of categories.",
        "example": "In a home audio group, “Speakers” and “Setup help” overlap on almost every placement question. Use “Setup help” as the flair and let the title carry the speaker model."
      },
      {
        "id": "what-is-the-difference-between-a-topic-and-an-intent",
        "heading": "What is the difference between a topic and an intent?",
        "body": "A topic describes the object under discussion. An intent describes what the author needs. Use topics when people routinely browse one object and skip everything else. Use intent when experienced members mainly want to find unsolved questions. Mixing both systems in the same short list can make the choice arbitrary.",
        "link": {
          "slug": "reddit-user-flair",
          "label": "Compare post categories with optional member labels"
        }
      },
      {
        "id": "try-a-sorting-exercise-before-requiring-flair",
        "heading": "Try a sorting exercise before requiring flair",
        "body": "Give two moderators the same ten titles. Ask them to choose independently and explain any hesitation. Rename the confusing categories before you set up the final options. Check whether members can select the labels intended for them.",
        "items": [
          "Keep staff announcements distinct from member discussion.",
          "Use readable text so color carries no essential meaning.",
          "Give an example of a borderline case in posting guidance."
        ]
      },
      {
        "id": "how-do-you-maintain-old-categories",
        "heading": "How do you maintain old categories?",
        "body": "Open a familiar category and read the first page of results. If it mostly collects unrelated posts, tighten its description or merge it with a better choice. Before retiring a label, review links from the sidebar and wiki that depend on it. Test those routes again after changing the setup."
      },
      {
        "id": "should-solved-questions-get-a-different-flair",
        "heading": "Should solved questions get a different flair?",
        "body": "Consider a Solved label if volunteers regularly browse for questions that still need attention. First check whether replacing the original flair would make useful examples harder to find. A group organized by device model may prefer to preserve that category and add a clear solution summary in a comment instead."
      }
    ],
    "related": [
      "subreddit-wiki",
      "reddit-search-discovery",
      "subreddit-post-ideas"
    ]
  },
  {
    "slug": "subreddit-wiki",
    "keyword": "how to build a subreddit wiki",
    "title": "How to build a subreddit wiki that answers real questions",
    "topic": "Getting started",
    "updated": "2026-12-29",
    "description": "Turn repeated Reddit discussions into a useful community wiki with a simple index, maintained answers and a clear process for correcting old advice.",
    "answer": "Build the smallest reference that resolves a question moderators answer repeatedly. Start with an index organized by tasks, one carefully checked answer and a way for readers to report changes. Expand only after members can find and use that first page.",
    "sections": [
      {
        "id": "which-discussions-deserve-a-wiki-page",
        "heading": "Which discussions deserve a wiki page?",
        "reference": "wiki",
        "body": "Look for a question with a stable core and several useful discussions scattered across time. A bike touring group might see repeated requests for a packing list. Personal preferences vary, but the distinctions between a day ride, a supported trip and a camping tour make a useful permanent starting point."
      },
      {
        "id": "write-an-answer-that-keeps-its-context",
        "heading": "Write an answer that keeps its context",
        "body": "Put a concise answer above the references. Record when someone last checked it and the conditions under which it applies. A list copied from one rider’s trip can be misleading if it omits the season or access to supplies. Add a sentence explaining where reasonable people disagree.",
        "example": "For a two-night ride with a shop each day, plan the first day’s food and identify the next reliable stop. For a remote route, use the separate resupply worksheet. Last review and corrections belong next to the list."
      },
      {
        "id": "give-the-index-a-clear-order",
        "heading": "Give the index a clear order",
        "body": "Choose page names that describe a member’s next decision. Link to the most common tasks first. Limit editing access to people responsible for checking updates and confirm that ordinary readers can open each public page.",
        "items": [
          "Start a trip — choose a route and estimate distance.",
          "Pack for the conditions — compare example lists.",
          "Report an outdated entry — send a correction with a source."
        ],
        "link": {
          "slug": "subreddit-sidebar",
          "label": "Give the wiki a visible entry point in the sidebar"
        }
      },
      {
        "id": "how-do-you-stop-a-wiki-from-going-stale",
        "heading": "How do you stop a wiki from going stale?",
        "body": "Assign each page a reviewer and a reason to revisit it. A packing checklist might need a seasonal pass. A page about train policies needs a check whenever an operator changes its terms. Mark uncertain entries clearly and remove broken recommendations until someone can verify them."
      },
      {
        "id": "how-do-you-handle-two-valid-answers",
        "heading": "How do you handle two valid answers?",
        "body": "Write a decision point near the top of the page. For the bike example, ask whether the rider will pass an open shop each day. Send each answer to the appropriate section and include the assumptions behind it. Add a date if seasonal opening hours could invalidate the recommendation."
      }
    ],
    "related": [
      "subreddit-post-ideas",
      "repeat-questions",
      "member-led-content",
      "open-source-subreddit"
    ]
  },
  {
    "slug": "subreddit-sidebar",
    "keyword": "subreddit sidebar ideas",
    "title": "Subreddit sidebar ideas for a faster first visit",
    "topic": "Getting started",
    "updated": "2026-12-29",
    "description": "Choose useful Reddit sidebar widgets, order frequently used links and audit what members can actually reach from a phone.",
    "answer": "Build the sidebar around the questions visitors ask while deciding whether to stay. Show what the community covers, how to contribute and where to find recurring resources. Give essential links a second home in a visible post so readers can find them across devices.",
    "sections": [
      {
        "id": "what-should-come-first",
        "heading": "What should come first?",
        "reference": "sidebar",
        "body": "List five recent navigation questions from mod mail. Sort them by how often they occur and how much confusion they cause. A neighborhood exchange group might hear “Where can I offer a spare desk?” every day while requests for the founding story are rare. Put the posting instructions ahead of the history."
      },
      {
        "id": "choose-a-widget-for-each-job",
        "heading": "Choose a widget for each job",
        "body": "Review the sidebar options available in your community settings. Use short text for a rule that matters before anyone clicks. Use a list of links for several destinations with clear names. A related communities list is useful when neighboring groups handle requests outside your scope.",
        "example": "For a local exchange, offer “How to list an item”, “Find a pickup zone” and “Mark an item collected”. Each label describes a result someone can recognize after opening the link.",
        "link": {
          "slug": "subreddit-partnerships",
          "label": "Agree on referrals with a neighboring community"
        }
      },
      {
        "id": "how-do-you-check-mobile-navigation",
        "heading": "How do you check mobile navigation?",
        "body": "Open a recent discussion directly on a phone. Start a timer and try to find the pickup instructions without returning to a desktop. Repeat from the community homepage. If the route is hard to explain in a sentence, put a direct link in your welcome or highlighted post as well."
      },
      {
        "id": "clean-up-links-after-a-change",
        "heading": "Clean up links after a change",
        "body": "Keep a small inventory with the label, destination, owner and last check. When you retire a weekly thread, make sure no shortcut still sends readers to a closed discussion. Ask a teammate to check the links from an ordinary account because moderator permissions can hide a broken path.",
        "items": [
          "Remove links that lead to private drafts.",
          "Rename two shortcuts that sound interchangeable.",
          "Replace expired event notices with a stable calendar."
        ]
      },
      {
        "id": "how-many-shortcuts-can-you-remove-safely",
        "heading": "How many shortcuts can you remove safely?",
        "body": "Start with duplicates that point to the same destination. For the remaining links, ask a moderator to complete three ordinary tasks using the shorter version. Keep infrequently used routes that serve an essential purpose, such as contacting the team. Move background reading into a separate index and check for new navigation questions afterward."
      }
    ],
    "related": [
      "reddit-community-guide",
      "subreddit-wiki",
      "promote-your-subreddit"
    ]
  }
];
