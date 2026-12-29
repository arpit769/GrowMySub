import type { Guide } from "../guides";

export const moderation: Guide[] = [
  {
    "slug": "subreddit-rules",
    "keyword": "subreddit rules examples",
    "title": "Subreddit rules examples that make posting easier",
    "topic": "Moderation",
    "updated": "2026-12-29",
    "description": "Use rules with examples, exceptions and a clear correction path. Test three common Reddit community policies against borderline submissions.",
    "answer": "Write each rule around a behavior someone can recognize before posting. Include a permitted example, a common mistake and a way to fix it. A moderator should be able to point to the same sentence when explaining a decision.",
    "sections": [
      {
        "id": "which-rules-do-you-actually-need",
        "heading": "Which rules do you actually need?",
        "reference": "rules",
        "body": "Review the last ten difficult decisions. Separate problems already addressed by Reddit’s sitewide rules from expectations unique to your group. Prioritize recurring confusion over unlikely edge cases. A short policy with one clear example often answers more questions than several overlapping prohibitions."
      },
      {
        "id": "three-rules-for-a-beginner-electronics-forum",
        "heading": "Three rules for a beginner electronics forum",
        "body": "Imagine a newcomer trying to ask why a kit will not switch on. They need to know what information to include, what belongs in a photo and how members are expected to respond. Give each requirement its own recognizable name.",
        "items": [
          "Describe the fault. Include the kit model, expected behavior and what you observed. Add the missing detail if a moderator asks.",
          "Protect identifying details. Crop addresses, order numbers and account information from photographs before sharing.",
          "Discuss the work. Explain which step deserves a second look and leave comments about the author’s intelligence out of the thread."
        ]
      },
      {
        "id": "how-should-you-handle-an-exception",
        "heading": "How should you handle an exception?",
        "body": "Ask two moderators to apply the draft to a homemade device with no model number. If one would remove the question and another would approve it, add an equivalent way to comply. A labeled diagram or short description may give responders the information they need.",
        "example": "“Include a model number or, for a custom build, describe the parts involved.” This makes the exception visible before the first submission.",
        "link": {
          "slug": "train-reddit-moderators",
          "label": "Practice applying the policy with a new moderator"
        }
      },
      {
        "id": "how-do-you-introduce-a-policy-change",
        "heading": "How do you introduce a policy change?",
        "body": "Show the old wording, the new wording and a representative example in an announcement. Give a start date and explain how members can ask for review. After a few weeks, compare similar decisions and member questions. Revise whichever sentence still requires a private explanation."
      },
      {
        "id": "can-two-rules-apply-to-the-same-post",
        "heading": "Can two rules apply to the same post?",
        "body": "Choose the most actionable reason to explain first. A listing with an unclear title and a prohibited commercial link will remain ineligible after a title edit alone. Tell the author what needs to change for the post to qualify, then point to the title example if they want to revise it."
      }
    ],
    "related": [
      "public-or-restricted-subreddit",
      "self-promotion-rules",
      "moderate-a-growing-subreddit"
    ]
  },
  {
    "slug": "self-promotion-rules",
    "keyword": "subreddit self promotion rules",
    "title": "A self-promotion policy for a growing subreddit",
    "topic": "Moderation",
    "updated": "2026-12-29",
    "description": "Write a fair Reddit self-promotion rule for creators, vendors and ordinary members with sample wording for disclosures and recurring promotion threads.",
    "answer": "Decide which commercial contributions help your readers, where they belong and how authors must disclose an interest. Apply the same rules to moderators, regulars and newcomers. Make the standard specific enough to cover a link, a coupon and a request for private messages.",
    "sections": [
      {
        "id": "what-counts-as-a-personal-interest",
        "heading": "What counts as a personal interest?",
        "reference": "spam",
        "body": "Start with what the poster might gain. A referral payout, a sale, a newsletter subscriber or publicity for an employer can affect how readers interpret a recommendation. A disclosure helps readers understand the relationship. It still needs to fit the community’s rules about where promotion belongs."
      },
      {
        "id": "choose-a-model-your-team-can-maintain",
        "heading": "Choose a model your team can maintain",
        "body": "A volunteer-run advice group may exclude commercial links entirely. A makers’ community may reserve a regular showcase for people who sell their work. A technical group may permit a maintainer to answer questions about their product when they identify themselves and provide a useful standalone answer.",
        "example": "“Share your own products only in the monthly maker thread. Start with your connection to the item. Elsewhere you can explain your process without a shop link, coupon or request to message you for prices.”",
        "link": {
          "slug": "reddit-megathreads",
          "label": "Keep commercial submissions organized in one recurring discussion"
        }
      },
      {
        "id": "how-do-you-handle-a-mixed-case",
        "heading": "How do you handle a mixed case?",
        "body": "Consider a detailed repair tutorial that ends with a link to the author’s paid course. Ask whether removing the promotion would leave the tutorial usable. If so, explain which sentence to change and where the course may be shared. If the entire answer requires payment, direct it to the appropriate space or decline it."
      },
      {
        "id": "how-can-members-tell-the-policy-is-fair",
        "heading": "How can members tell the policy is fair?",
        "body": "Publish the criteria and include an example involving a moderator’s own project. Have another moderator review cases involving a teammate’s financial interest. Keep private notes on comparable decisions and inspect any pattern of inconsistent treatment. Avoid promising a universal posting ratio that supposedly guarantees permission in other subreddits."
      },
      {
        "id": "what-about-a-free-tool-made-by-a-member",
        "heading": "What about a free tool made by a member?",
        "body": "Look at the author’s relationship and what the reader must do to use it. A free calculator that requires an email address may still collect leads. Ask for a clear disclosure and apply the same placement rule you would use for a similar contribution by a company or moderator."
      }
    ],
    "related": [
      "crosspost-on-reddit",
      "brand-subreddit",
      "subreddit-rules"
    ]
  },
  {
    "slug": "recruit-reddit-moderators",
    "keyword": "how to recruit Reddit moderators",
    "title": "How to recruit Reddit moderators for a specific coverage gap",
    "topic": "Moderation",
    "updated": "2026-12-29",
    "description": "Identify the work your subreddit needs, write a clear moderator application and evaluate candidates with a realistic moderation exercise.",
    "answer": "Recruit for a documented gap in the team’s work. Describe the duties, expected availability and support someone will receive. Give every candidate the same small scenario and assess how they explain a judgment call.",
    "sections": [
      {
        "id": "when-does-the-team-need-another-person",
        "heading": "When does the team need another person?",
        "reference": "recruit",
        "body": "Track the age of pending items and note when reports arrive. If every backlog follows a single scheduled promotion, redesigning the thread may solve the problem. If ordinary questions wait through an entire weekend because nobody is available, you have a specific opening to describe.",
        "link": {
          "slug": "subreddit-response-time",
          "label": "Measure the delay people experience before getting help"
        }
      },
      {
        "id": "what-belongs-in-the-recruitment-post",
        "heading": "What belongs in the recruitment post?",
        "body": "Name the work plainly. A person who enjoys welcoming newcomers may have little interest in handling disputes. State whether the role includes mod mail, queue review or running events. Explain how the team makes difficult decisions and what happens when a volunteer needs a break.",
        "example": "“We’re looking for a volunteer to check weekend submissions in our model railway community. Most questions involve missing scale information or sales links. A current moderator will review difficult cases with you during the first month.”"
      },
      {
        "id": "how-should-you-compare-applicants",
        "heading": "How should you compare applicants?",
        "body": "Keep applications private, request only information relevant to the role and avoid collecting personal identification for routine volunteer screening. Give each applicant an invented post that sits between two rules. Ask for their next action and a short message to the author.",
        "items": [
          "Can they identify which rule applies and what information is missing?",
          "Can they explain the decision without humiliating a newcomer?",
          "Do they recognize when another moderator should review a case?"
        ]
      },
      {
        "id": "what-happens-after-someone-joins",
        "heading": "What happens after someone joins?",
        "reference": "permissions",
        "body": "Agree on the initial duties and grant the permissions those duties require. Pair the volunteer with a point of contact. Schedule a check-in after their first few shifts and ask which decisions felt unclear. If the original backlog persists, revisit when coverage is needed before expanding anyone’s workload."
      },
      {
        "id": "what-if-there-is-only-one-applicant",
        "heading": "What if there is only one applicant?",
        "body": "Use the same scenario and responsibilities you would use with a larger group. Discuss any mismatch in availability openly. A limited role with a mentor may cover part of the need while you keep looking. If nobody can support the volunteer, reduce optional events temporarily and keep essential review work covered."
      }
    ],
    "related": [
      "revive-a-subreddit",
      "train-reddit-moderators",
      "subreddit-report-template"
    ]
  },
  {
    "slug": "train-reddit-moderators",
    "keyword": "how to train Reddit moderators",
    "title": "How to train Reddit moderators with practice cases",
    "topic": "Moderation",
    "updated": "2026-12-29",
    "description": "Build a first-week moderator training plan with sample queue decisions, feedback questions and a safe handoff to independent work.",
    "answer": "Start with invented examples that reflect your community’s recurring decisions. Let the new moderator explain a proposed action before they handle a real case. Introduce independent duties gradually as the team agrees on how the rules apply.",
    "sections": [
      {
        "id": "what-should-a-new-moderator-read-first",
        "heading": "What should a new moderator read first?",
        "reference": "training",
        "body": "Give the volunteer a short orientation with the public rules, the private escalation route and a description of their assigned duties. Walk through one straightforward approval and one decision that required another opinion. Explain how to find recent policy changes. Avoid handing over an entire archive of private correspondence."
      },
      {
        "id": "run-three-practice-cases",
        "heading": "Run three practice cases",
        "body": "Use the same fictional setting throughout the exercise. In a furniture restoration community, members may ask for help, show their work or promote a business. Ask the trainee to identify what is known, what they would ask and which action they would take.",
        "items": [
          "A beginner posts a chair photo with no question. The group accepts finished projects as well as help requests.",
          "A restorer shares a tutorial and adds a discount code for their own shop. Promotion is limited to Fridays.",
          "Two members disagree about a repair and one attacks the other personally. The technical disagreement remains useful."
        ],
        "link": {
          "slug": "subreddit-rules",
          "label": "Use written examples to resolve ambiguous rule wording"
        }
      },
      {
        "id": "what-does-useful-feedback-sound-like",
        "heading": "What does useful feedback sound like?",
        "body": "Compare the reasons behind the decisions. A trainee may reach the same result for a reason that would fail on a similar case. Ask what small change would reverse their decision. Practice a reply that gives the member a clear next step.",
        "example": "“I would keep the repair explanation, ask the author to remove the code and point them to Friday’s thread. I’d ask another moderator to review it if the shop belonged to a teammate.”"
      },
      {
        "id": "when-is-someone-ready-to-work-independently",
        "heading": "When is someone ready to work independently?",
        "body": "Review a few routine shifts together. Look for consistent decisions, respectful explanations and early requests for help when the situation is unclear. Agree on the types of cases the volunteer can handle alone. Revisit that agreement when the rules or the person’s responsibilities change."
      },
      {
        "id": "how-can-experienced-moderators-stay-consistent",
        "heading": "How can experienced moderators stay consistent?",
        "body": "Once a month, choose one anonymized decision that required discussion. Ask each moderator to describe how they would handle it today. When the answers diverge, identify whether the difference is in the rule, the evidence or the available tools. Record the agreed example for the next person who joins the team."
      }
    ],
    "related": [
      "moderate-a-growing-subreddit",
      "recruit-reddit-moderators",
      "reddit-post-guidance"
    ]
  },
  {
    "slug": "reddit-post-guidance",
    "keyword": "Reddit post guidance for moderators",
    "title": "How Reddit post guidance can prevent avoidable removals",
    "topic": "Moderation",
    "updated": "2026-12-29",
    "description": "Set up a helpful posting reminder, test it on borderline examples and measure whether newcomers can correct common mistakes before submitting.",
    "answer": "Use post guidance to give a timely, specific reminder while a member is composing a submission. Begin with one recurring mistake and an informational message. Check where it appears and whether it helps before considering more restrictive actions.",
    "sections": [
      {
        "id": "which-problem-belongs-in-a-reminder",
        "heading": "Which problem belongs in a reminder?",
        "reference": "guidance",
        "body": "A travel photography community often receives requests for location advice without a region or season. Those details materially change the answer. A reminder can show what to include before a moderator has to ask. A dispute over whether a photo was edited deceptively needs human judgment and context."
      },
      {
        "id": "write-a-message-that-helps-the-author-finish",
        "heading": "Write a message that helps the author finish",
        "body": "Name the missing detail, explain why it matters and give a short example. Keep it brief enough to read without losing the original draft. In the community’s automation controls, use the available post guidance conditions to narrow the message to likely requests.",
        "example": "“Asking where to photograph autumn colors? Include the general region and month so members can suggest a realistic route. Leave exact home addresses and private property details out.”"
      },
      {
        "id": "what-should-you-test-before-using-it-widely",
        "heading": "What should you test before using it widely?",
        "body": "Prepare draft examples with no real member information. Check expected matches and false alarms. A phrase such as “where to” can also appear in a detailed guide that answers the question already. Adjust the condition or wording if ordinary contributions keep triggering a distracting reminder.",
        "items": [
          "A short request with no region should see a useful prompt.",
          "A complete request should remain easy to submit.",
          "A photo essay with similar wording should avoid irrelevant interruptions."
        ],
        "link": {
          "slug": "repeat-questions",
          "label": "Handle repeat questions that still reach the community"
        }
      },
      {
        "id": "how-do-you-judge-the-outcome",
        "heading": "How do you judge the outcome?",
        "body": "Compare a sample of similar submissions before and after the change. Track how many still need the missing detail and how many authors report confusion. A drop in removals alongside a sharp drop in genuine posts deserves investigation. If the reminder causes more problems than it solves, disable it and revise the example with the team."
      },
      {
        "id": "what-if-members-write-in-several-languages",
        "heading": "What if members write in several languages?",
        "body": "Test ordinary phrases in each language with a fluent volunteer. Narrow any condition that fires on unrelated words and give the author a short message they can understand. A multilingual community may be better served by a clear example in the posting guide when a reliable match is difficult to define."
      }
    ],
    "related": [
      "subreddit-post-flair",
      "moderate-a-growing-subreddit",
      "train-reddit-moderators"
    ]
  }
];
