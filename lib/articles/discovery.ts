import type { Guide } from "../guides";

export const discovery: Guide[] = [
  {
    "slug": "subreddit-seo",
    "keyword": "subreddit SEO for Google",
    "title": "Subreddit SEO for Google starts with an answer people can use",
    "topic": "Discovery",
    "updated": "2026-12-29",
    "description": "Help readers find public Reddit discussions on Google with clear titles, specific answers and current references. Learn what a moderator can control.",
    "answer": "A moderator can improve a public discussion’s usefulness and clarity. Reddit controls the page infrastructure, and Google decides whether to index and rank it. Focus on a question people ask, a descriptive title and a solution a reader can understand without opening five other tabs.",
    "sections": [
      {
        "id": "which-reddit-questions-are-worth-developing",
        "heading": "Which Reddit questions are worth developing?",
        "body": "Start with a recurring question that receives incomplete or conflicting answers. A search for a coffee grinder setting often turns up numbers without a model or brewing method. A useful discussion can explain the setup and the symptoms that led someone to adjust it. Identify the missing detail before drafting another post."
      },
      {
        "id": "how-should-you-write-a-searchable-title",
        "heading": "How should you write a searchable title?",
        "reference": "titles",
        "body": "Include the object, the problem and the condition that changes the answer. A straightforward title makes the page easier to recognize in search results and in the subreddit feed. Google can generate its own title link. A moderator has no switch that forces the exact wording to appear.",
        "example": "“Why does my hand grinder produce uneven grounds at a coarse setting?” gives a reader enough information to decide whether to open the thread. Add the model if it matters to the diagnosis.",
        "link": {
          "slug": "reddit-post-titles",
          "label": "Rewrite a vague title around the reader’s problem"
        }
      },
      {
        "id": "make-the-discussion-useful-after-the-first-week",
        "heading": "Make the discussion useful after the first week",
        "body": "Ask the author whether they can add the outcome to their original post. If you maintain a public index, summarize the solution there with a link to the discussion. Preserve competing explanations and label any untested suggestion clearly.",
        "items": [
          "Describe what changed between the unsuccessful and successful attempts.",
          "Write down important details shown only in a photo.",
          "Note any product version that limits the answer."
        ]
      },
      {
        "id": "can-you-check-whether-google-found-a-thread",
        "heading": "Can you check whether Google found a thread?",
        "reference": "growth",
        "body": "Look for the specific public discussion by title and compare the result with a broader question. A single search result varies by context and cannot establish a stable position. Track useful follow-up questions over time. Search Console access for a website you own covers that property and gives no private search analytics for reddit.com."
      },
      {
        "id": "can-a-moderator-submit-a-subreddit-sitemap-to-google",
        "heading": "Can a moderator submit a subreddit sitemap to Google?",
        "body": "A community moderator ordinarily controls posts and settings within Reddit. Submitting a sitemap through Search Console requires access to the relevant verified property. For a separate site you operate, include its own canonical guides in its sitemap. Link to relevant public Reddit discussions from those guides when they provide useful evidence or context."
      }
    ],
    "related": [
      "reddit-search-discovery",
      "how-to-grow-a-subreddit",
      "subreddit-wiki"
    ]
  },
  {
    "slug": "reddit-search-discovery",
    "keyword": "how to find a subreddit in Reddit search",
    "title": "How to find your subreddit in Reddit search",
    "topic": "Discovery",
    "updated": "2026-12-29",
    "description": "Troubleshoot missing communities, distinguish a name search from a topic search and help newcomers find the right threads inside your subreddit.",
    "answer": "Test the community name and the topic separately. A reader who already knows the name is navigating to a destination. Someone typing a problem into Reddit search may find a useful post before they ever see the community listing. Each path needs a different check.",
    "sections": [
      {
        "id": "does-the-exact-community-name-work",
        "heading": "Does the exact community name work?",
        "reference": "search",
        "body": "Copy the community name from its address and run a broad Reddit search. Make sure the search is not limited to a different community. Look at community results as well as individual posts. If a direct link works but the exact name is hard to find, record the device, account state and query before changing anything."
      },
      {
        "id": "who-is-allowed-to-discover-the-community",
        "heading": "Who is allowed to discover the community?",
        "reference": "discovery",
        "body": "Review visibility and discovery settings with another moderator. Consider whether the intended audience includes people browsing without an account. Privacy decisions matter more than a convenient search result. Keep a deliberately private group within its agreed audience and explain the approved joining route where appropriate.",
        "link": {
          "slug": "public-or-restricted-subreddit",
          "label": "Compare public and restricted participation settings"
        }
      },
      {
        "id": "can-people-find-the-language-they-actually-use",
        "heading": "Can people find the language they actually use?",
        "body": "Pick a recent example. A new aquarium owner might search “white fuzz on driftwood” while experienced keepers write “biofilm”. A clear thread title can use the everyday description, with the technical term explained in the answer. This gives both groups a shared reference without turning the post into a list of synonyms.",
        "example": "Ask three people to find the same answer. One starts at the subreddit, one uses Reddit’s general search and one follows a shared discussion link. Note the first wrong turn each person makes."
      },
      {
        "id": "what-if-the-right-answer-stays-buried",
        "heading": "What if the right answer stays buried?",
        "body": "Search within the community for the terms you recorded. Compare the returned posts with the resources you maintain. Add a link from a relevant guide or update a vague resource label. Repeat the same searches later and save the results as observations. A clearer path through your own index is useful even if search ordering stays unchanged."
      },
      {
        "id": "what-if-search-results-differ-between-members",
        "heading": "What if search results differ between members?",
        "body": "Compare the exact query, selected result type and scope before drawing conclusions. One person might be searching comments inside the group while another searches communities across Reddit. Save the direct address of the useful post in your guide so visitors have a dependable alternative even when their search results differ."
      }
    ],
    "related": [
      "subreddit-name",
      "subreddit-post-flair",
      "subreddit-seo"
    ]
  },
  {
    "slug": "crosspost-on-reddit",
    "keyword": "how to crosspost on Reddit",
    "title": "How to crosspost on Reddit and respect the receiving community",
    "topic": "Discovery",
    "updated": "2026-12-29",
    "description": "Decide whether to repost a Reddit discussion, write a useful destination title and handle questions in both communities without duplicate promotion.",
    "answer": "Use Reddit’s repost option when another community welcomes it and the original discussion adds value there. Read the destination rules before selecting a community. Explain why the post fits that audience and be available to answer questions where the repost appears.",
    "sections": [
      {
        "id": "when-should-you-skip-the-crosspost",
        "heading": "When should you skip the crosspost?",
        "body": "Imagine a woodworking community shares a folding desk plan. A group about small apartments might value measurements and floor clearance. A group for selling secondhand furniture may have no use for a construction plan. A large overlap in vocabulary tells you little about the purpose of either group.",
        "items": [
          "Check restrictions on self-promotion and repeated links.",
          "Read any instructions about where shared resources belong.",
          "Leave private or sensitive conversations within their intended audience."
        ]
      },
      {
        "id": "how-does-the-repost-workflow-work",
        "heading": "How does the repost workflow work?",
        "reference": "repost",
        "body": "Open the original post and look for the share or repost action. Choose an eligible destination, check the proposed title and select any required flair. Review the preview for identifying details or missing context. If the destination does not accept that format, respect the restriction. Ask its moderators about an appropriate alternative only when the rules leave room for one."
      },
      {
        "id": "what-makes-a-good-destination-title",
        "heading": "What makes a good destination title?",
        "body": "Name the benefit the second group cares about. Include the source relationship when you run the original group. Keep credit attached to the creator. A destination reader should be able to discuss a practical trade-off even if they never join your subreddit.",
        "example": "“A folding workbench that needs 32 cm of wall clearance. Would the open legs block a narrow hallway?” invites a different discussion from a woodworking question about hinges.",
        "link": {
          "slug": "self-promotion-rules",
          "label": "Decide when a community mention counts as promotion"
        }
      },
      {
        "id": "how-do-you-follow-up",
        "heading": "How do you follow up?",
        "body": "Check both threads for corrections. If the creator revises the measurements, point readers to the correction wherever the old numbers could mislead them. Record whether the receiving group found a new problem or use for the design. That information tells you more about a possible ongoing relationship than a single spike in visits."
      },
      {
        "id": "should-the-original-author-or-a-moderator-share-it",
        "heading": "Should the original author or a moderator share it?",
        "body": "Ask the creator whether they want to share their own work, especially if the post includes a personal project or recognizable photo. Agree on who will answer questions. A moderator who handles the repost can explain their role and send corrections back to the creator without asking readers to vote on either thread."
      }
    ],
    "related": [
      "subreddit-partnerships",
      "promote-your-subreddit",
      "reddit-post-insights"
    ]
  },
  {
    "slug": "subreddit-partnerships",
    "keyword": "subreddit partnerships",
    "title": "How to build a useful partnership between two subreddits",
    "topic": "Discovery",
    "updated": "2026-12-29",
    "description": "Plan a small collaboration between related Reddit communities with a mod mail example, a division of responsibilities and a way to evaluate the result.",
    "answer": "Find a community that answers the next question your members ask. Propose one project that helps readers in both places. Agree on who hosts each part and what each group allows before announcing anything publicly.",
    "sections": [
      {
        "id": "where-do-members-already-need-a-referral",
        "heading": "Where do members already need a referral?",
        "body": "Review the last month of questions that ended with “someone in another group might know”. A native plant group can identify a species but may struggle with a photograph of an insect eating it. An insect identification group might need help with the host plant. Each can provide missing context for the other."
      },
      {
        "id": "what-should-a-partnership-request-say",
        "heading": "What should a partnership request say?",
        "reference": "growth",
        "body": "Send a short private proposal through the community’s moderator contact route. Describe why the project fits, what time it would take and which part your team will own. Keep it easy to decline. A sidebar link or public endorsement should be a separate decision.",
        "example": "“We moderate a native plant group. Could we try a one-week identification clinic? We would collect plant photos and label the host species. Would your team like to host the insect questions under your usual submission rules?”"
      },
      {
        "id": "design-a-handoff-that-works-for-readers",
        "heading": "Design a handoff that works for readers",
        "body": "Use a shared example to test the instructions before opening the event. Check whether both groups can accept the proposed format. If one team loses coverage, agree on a closing note that explains where unresolved questions can go.",
        "items": [
          "Name one person in each community to handle changes.",
          "Write down which thread receives new submissions.",
          "Explain whether contributors may reuse photographs and request permission first."
        ],
        "link": {
          "slug": "host-reddit-ama",
          "label": "Plan a live question session with a guest"
        }
      },
      {
        "id": "should-you-repeat-the-project",
        "heading": "Should you repeat the project?",
        "body": "Count questions that received a useful answer and note any submissions redirected more than once. Ask each team how much unexpected work landed in the queue. A collaboration that solved four difficult questions in an afternoon may be worth repeating. If most of the effort involved moving posts, try a permanent resource link instead."
      },
      {
        "id": "what-if-the-partner-group-is-much-larger",
        "heading": "What if the partner group is much larger?",
        "body": "Set a limit on the workload your volunteers can take on. A small team might offer to identify ten plant samples and publish an illustrated key afterward. Explain what happens to later submissions before the event starts. The larger team can host the intake thread and send over only the agreed selection with contributors’ permission."
      }
    ],
    "related": [
      "subreddit-sidebar",
      "crosspost-on-reddit",
      "promote-your-subreddit",
      "discord-to-reddit"
    ]
  },
  {
    "slug": "newsletter-to-subreddit",
    "keyword": "grow a subreddit with a newsletter",
    "title": "How to bring newsletter readers into a subreddit",
    "topic": "Discovery",
    "updated": "2026-12-29",
    "description": "Turn an email edition into a useful Reddit discussion with one focused question, a direct thread link and a follow-up readers can recognize.",
    "answer": "Invite subscribers into one specific public conversation related to the issue they just read. Link directly to the discussion, explain what they can contribute and leave a useful summary in the newsletter for readers who prefer email.",
    "sections": [
      {
        "id": "what-belongs-in-the-newsletter-and-what-belongs-on-reddit",
        "heading": "What belongs in the newsletter and what belongs on Reddit?",
        "body": "Finish the main lesson in the email. Use the subreddit for the part that improves when people compare experiences. A newsletter about repairing clothes can show how to sew a patch. The community can compare how different fabrics hold up after washing. Readers now have a reason to look at more than one reply."
      },
      {
        "id": "write-the-reddit-post-before-sending-the-email",
        "heading": "Write the Reddit post before sending the email",
        "reference": "posts",
        "body": "Open with a short explanation that works for an existing member who never subscribed. Add your own example and ask one question. If the content is tied to a business, state your connection and follow the community’s rules. Test the link outside your moderator account.",
        "example": "“The denim patch held through three washes but the jersey puckered at the edges. What fabric did you repair, and what happened after the first wash?” Include enough detail for someone to compare their result.",
        "link": {
          "slug": "reddit-photo-prompts",
          "label": "Make comparison photos easier to contribute"
        }
      },
      {
        "id": "use-one-invitation-and-protect-reader-privacy",
        "heading": "Use one invitation and protect reader privacy",
        "body": "Place the invitation next to the relevant lesson. Give the thread a descriptive link label. Let people choose whether to take part publicly. An email reply sent privately is separate from a Reddit contribution. Ask before quoting a reader, and never pair their email identity with their Reddit username in a recap."
      },
      {
        "id": "how-can-you-judge-the-result",
        "heading": "How can you judge the result?",
        "body": "Compare link clicks from the edition with new discussion activity during the same period. Those numbers come from different systems, so they cannot tell you exactly who joined. Read the contributions and look for specific details you could use in a future lesson. Close the loop in the next issue with a short summary and credit approved by the contributors."
      },
      {
        "id": "what-if-subscribers-reply-by-email-instead",
        "heading": "What if subscribers reply by email instead?",
        "body": "Answer them in the channel they chose. When several private replies raise the same broad question, write a fresh example using your own materials and ask the public group to solve it. Do not publish a private message or attribute a distinctive experience without permission. Keep an email route available for the next issue."
      }
    ],
    "related": [
      "discord-to-reddit",
      "recurring-reddit-posts",
      "member-led-content"
    ]
  }
];
