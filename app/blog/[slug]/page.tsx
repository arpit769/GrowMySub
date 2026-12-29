import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { StructuredData } from "@/components/StructuredData";
import { getGuide, source } from "@/lib/guides";
import { featured } from "@/lib/featured";
import { absolute, organization, pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{slug: string}> };

export async function generateMetadata({params}: PageProps) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const path = "/blog/" + guide.slug;
  return pageMetadata({
    path, title: guide.title + " | GrowMySub", description: guide.description,
    ...featured(guide.slug), modified: guide.updated
  });
}

export default async function GuidePage({params}: PageProps) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  const url = absolute("/blog/" + guide.slug);
  const art = featured(guide.slug);
  const date = new Date(guide.updated).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
  return <article className="article-wrap wrap">
    <StructuredData data={{ "@graph": [
      {
        "@type": "BlogPosting", headline: guide.title, description: guide.description,
        url, mainEntityOfPage: url, image: absolute(art.image), inLanguage: "en", keywords: guide.keyword,
        author: organization, publisher: organization, articleSection: guide.topic,
        dateModified: guide.updated, isPartOf: { "@type": "Blog", url: absolute("/blog"), name: "GrowMySub blog" }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absolute("/") },
          { "@type": "ListItem", position: 2, name: "Blog", item: absolute("/blog") },
          { "@type": "ListItem", position: 3, name: guide.title, item: url }
        ]
      }
    ] }}/>
    <nav aria-label="Breadcrumb" className="crumbs">
      <Link href="/">Home</Link><ChevronRight aria-hidden="true"/>
      <Link href="/blog">Blog</Link><ChevronRight aria-hidden="true"/>
      <span aria-current="page">{guide.topic}</span>
    </nav>
    <h1>{guide.title}</h1>
    <p className="byline">By GrowMySub <span aria-hidden="true">·</span> Updated <time dateTime={guide.updated}>{date}</time></p>
    <div className="reading-layout">
      <aside>
        <nav aria-label="On this page">
          <strong>On this page</strong>
          {guide.sections.map(section => <a key={section.id} href={"#" + section.id}>{section.heading}</a>)}
        </nav>
      </aside>
      <div className="guide-text">
        <p className="answer">{guide.answer}</p>
        <Image className="feature-image" src={art.image} alt={art.alt} width={1200} height={630} unoptimized loading="eager"/>
        {guide.sections.map(section => {
          const ref = section.reference && source(section.reference);
          return <section key={section.id} id={section.id}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
            {section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
            {section.example && <div className="guide-example">
              <strong>Example</strong><p>{section.example}</p>
            </div>}
            {ref && <a className="source" href={ref.href}>{ref.publisher} · {ref.label} <ArrowUpRight aria-hidden="true"/></a>}
            {section.link && <Link className="in-guide" href={"/blog/" + section.link.slug}>{section.link.label} <ArrowRight aria-hidden="true"/></Link>}
          </section>;
        })}
        <section className="related">
          <h2>Related guides</h2>
          {guide.related.map(slug => <Link key={slug} href={"/blog/" + slug}>{getGuide(slug)!.title} <ArrowRight/></Link>)}
        </section>
        <div className="actions">
          <Link className="btn primary" href="/#pricing">Growth plans <ArrowRight/></Link>
          <Link className="text-link" href="/contact">Contact us <ArrowUpRight/></Link>
        </div>
      </div>
    </div>
  </article>;
}
