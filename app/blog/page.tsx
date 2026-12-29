import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { StructuredData } from "@/components/StructuredData";
import { guides } from "@/lib/guides";
import { featured } from "@/lib/featured";
import { GuideIndex } from "./GuideIndex";
import { absolute, organization, pageMetadata } from "@/lib/seo";
import { Checklist } from "./Checklist";

const description = "Learn how to grow a subreddit organically with a 30-day launch plan, Reddit post ideas, community promotion tips and moderation guides.";
const starter = "how-to-grow-a-subreddit";
export const metadata = pageMetadata({
  path: "/blog", title: "Subreddit Growth Blog & Reddit Guides | GrowMySub",
  description, ...featured(starter)
});

export default function Blog() {
  return <>
    <StructuredData data={{
      "@type": "Blog", name: "GrowMySub blog", url: absolute("/blog"),
      description, publisher: organization, inLanguage: "en",
      blogPost: guides.map(guide => ({
        "@type": "BlogPosting", headline: guide.title, url: absolute("/blog/" + guide.slug),
        dateModified: guide.updated, author: organization, image: absolute(featured(guide.slug).image)
      }))
    }}/>
    <section className="blog-intro wrap" aria-labelledby="blog-title">
      <div>
        <p className="blog-label"><BookOpen aria-hidden="true"/>GrowMySub blog</p>
        <h1 id="blog-title">Subreddit <span>growth guides</span></h1>
        <p>How do you grow a subreddit from scratch? Pick an audience, share a useful example and ask a question people can answer from experience.</p>
        <div className="intro-links">
          <Link className="btn primary" href={"/blog/" + starter}>Read the 30-day plan <ArrowRight/></Link>
          <a className="text-link" href="#guides">Browse {guides.length} guides</a>
        </div>
      </div>
      <Checklist/>
    </section>
    <GuideIndex entries={guides.map(({slug, title, topic, description, keyword}) =>
      ({slug, title, topic, description, keyword}))}/>
  </>;
}
