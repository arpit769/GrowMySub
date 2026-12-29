"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import type { Guide } from "@/lib/guides";

type Summary = Pick<Guide, "title" | "keyword" | "description" | "slug" | "topic">;

export function GuideIndex({entries}: {entries: Summary[]}) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const topics = [...new Set(entries.map(entry => entry.topic))].sort();
  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = entries.filter(entry => {
    if (topic && entry.topic !== topic) return false;
    const text = [entry.topic, entry.title, entry.keyword, entry.description].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });

  return <section className="guide-index" id="guides" aria-labelledby="guides-heading">
    <div className="wrap">
      <div className="library-heading">
        <h2 id="guides-heading">All guides</h2>
        <div className="guide-filters" role="search" aria-label="Find a guide">
          <label><Search aria-hidden="true"/>
            <input type="search" aria-label="Search guides" placeholder="Search guides" value={query}
              onChange={event => setQuery(event.target.value)}/>
          </label>
          <select value={topic} aria-label="Filter by topic" onChange={event => setTopic(event.target.value)}>
            <option value="">All topics</option>
            {topics.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div className="guide-count">
        <span role="status">{matches.length} {matches.length === 1 ? "guide" : "guides"}</span>
        {(query || topic) && <button onClick={() => {setQuery(""); setTopic("");}}>Clear filters</button>}
      </div>
      {!matches.length && <p>Try a shorter search or choose another topic.</p>}
      <ul>
        {matches.map(guide => <li className="guide-entry" key={guide.slug}>
          <Image unoptimized src={"/guides/" + guide.slug + ".webp"} alt="" width={480} height={252}/>
          <span>{guide.topic}</span>
          <h3><Link prefetch={false} href={"/blog/" + guide.slug}>{guide.title}<ArrowUpRight aria-hidden="true"/></Link></h3>
          <p>{guide.description}</p>
        </li>)}
      </ul>
    </div>
  </section>;
}
