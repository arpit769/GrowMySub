import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChartNoAxesCombined, MessagesSquare, ScanSearch, Plus } from "lucide-react";
import { Apply } from "@/components/Application";
import { Plans } from "@/components/Plans";
import { Results } from "@/components/Results";
import { StructuredData } from "@/components/StructuredData";
import { absolute, organization, pageMetadata } from "@/lib/seo";
import { DISCORD, growthRange, moderationUsd } from "@/lib/plans";

export const metadata = pageMetadata({
  path: "/",
  title: "GrowMySub | Organic Subreddit Growth",
  description: "Grow your subreddit with original Reddit posts, hands-on moderation and weekly progress updates. Explore growth plans for your community.",
  image: "/report.jpg"
});

const steps = [
  { Icon: ScanSearch, title: "Review your subreddit", body: "Tell us what you want to change. We look at your rules, recent posts and the topics your members already discuss." },
  { Icon: MessagesSquare, title: "Start new discussions", body: "We agree on a weekly schedule, then write and publish original posts. You can add daily moderation if you need it." },
  { Icon: ChartNoAxesCombined, title: "Review the response", body: "We look at visits, contributions and new members together each week. The conversations that worked shape your next posts." }
];

const quotes = [
  ["The plan gave us better posting rhythm and clearer positioning without risky shortcuts.", "Maya S.", "Founder, dev tools community"],
  ["We finally understood which topics created repeat discussion, not just one-off spikes.", "Jordan L.", "Creator, finance subreddit"]
];

const faqs = [
  ["How do you grow a subreddit organically?", "We look at the questions your members already ask, write original posts around them and find relevant places to share them where the rules allow it. We don’t use bots, buy votes or sell members."],
  ["Do I need to be a moderator?", "Yes. An active moderator needs to stay in touch throughout the campaign, share what’s working and coordinate on community rules. We can also help with day-to-day moderation."],
  ["What does a weekly plan cost?", `Growth plans cost ${growthRange} USD per week depending on the category. Managed Moderation costs $${moderationUsd} per week on its own or as an add-on. For other categories, we’ll prepare a custom quote. Applying is free.`],
  ["When will I see results?", "We review progress weekly. It can take several weeks to see a pattern. Results depend on your niche, posting consistency and audience. We can’t guarantee a specific number of members or views."],
  ["Can I change my plan?", "Yes. Contact your strategist or send a new application with your updated goals. We’ll agree on the revised scope and price with you first."],
  ["What happens after the campaign?", "We’ll share the topics and formats your members responded to, along with a posting rhythm you can keep up. You can also request managed moderation for ongoing support."]
];

export default function Home() {
  return <>
    <StructuredData data={{ "@graph": [
      organization,
      { "@type": "WebSite", name: organization.name, url: absolute("/"), publisher: { "@id": organization["@id"] } }
    ] }}/>
    <section className="hero wrap" aria-labelledby="headline">
      <div className="hero-content">
        <h1 id="headline">Organic growth<br/>for your <span>subreddit</span></h1>
        <p>We help Reddit moderators turn readers into regulars with original posts and weekly reports. Growth plans cost <strong>{growthRange} per week.</strong></p>
        <div className="actions">
          <a href="#pricing" className="btn primary">Growth plans <ArrowDown/></a>
          <Apply label="Start growing" className="btn outline"/>
        </div>
      </div>
      <Results/>
    </section>
    <Plans/>
    <section className="block process" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <h2 id="how-title">How it works</h2>
        <ol className="steps">
          {steps.map(({Icon,title,body}, i) => <li key={title}>
            <div className="step-marker"><Icon/><span>0{i+1}</span></div>
            <h3>{title}</h3><p>{body}</p>
          </li>)}
        </ol>
        <Link className="text-link guide-link" href="/blog/how-to-grow-a-subreddit">How to grow a subreddit in your first month <ArrowUpRight/></Link>
      </div>
    </section>
    <section className="block results" id="results" aria-labelledby="results-title">
      <div className="wrap split">
        <div className="side">
          <h2 id="results-title">What changed for moderators</h2>
          <p>We keep subreddit names private. Ask us on Discord for recent campaign results.</p>
          <a className="text-link" href={DISCORD} target="_blank" rel="noopener noreferrer">See proof on Discord <ArrowUpRight/></a>
        </div>
        <div className="testimonials">
          {quotes.map(([quote, name, role]) => <figure key={name}>
            <blockquote>“{quote}”</blockquote>
            <figcaption><strong>{name}</strong><span>{role}</span></figcaption>
          </figure>)}
        </div>
      </div>
    </section>
    <section className="block faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap split">
        <h2 id="faq-title">Frequently asked questions</h2>
        <div className="questions">
          {faqs.map(([q,a]) => <details key={q}><summary>{q}<Plus/></summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
    <section className="closing" aria-labelledby="closing-title">
      <div className="wrap">
        <div>
          <h2 id="closing-title">Tell us about your subreddit</h2>
          <p>Share your community and goals. We’ll review your fit and follow up.</p>
        </div>
        <div className="actions">
          <Link className="text-link" href="/contact">Contact us <ArrowUpRight/></Link>
          <Apply label="Start growing"/>
        </div>
      </div>
    </section>
  </>
}
