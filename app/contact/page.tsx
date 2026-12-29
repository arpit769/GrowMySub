import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Send } from "lucide-react";
import "./contact.css";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact GrowMySub",
  description: "Discuss a campaign, pricing or a partnership with GrowMySub directly on Telegram, WhatsApp or email."
});

const channels = [
  { label: "Telegram", display: "@arpit152", href: "https://t.me/arpit152", Icon: Send },
  { label: "WhatsApp", display: "+91 78002 00982", href: "https://wa.me/917800200982", Icon: MessageCircle },
  { label: "Email", display: "arpit@growmysub.com", href: "mailto:arpit@growmysub.com", Icon: Mail }
];

export default function Contact() {
  return (
    <section className="contact wrap" aria-labelledby="contact-title">
      <div className="contact-intro">
        <h1 id="contact-title">Contact <span>GrowMySub</span></h1>
        <p>Want to discuss a deal or a custom campaign? Send your subreddit link and a short note about what you have in mind.</p>
        <Link className="text-link" href="/#pricing">View growth plans <ArrowRight/></Link>
      </div>
      <address>
        <ul className="channels" aria-label="Direct contact options">
          {channels.map(({ label, display, href, Icon }) => (
            <li key={label}>
              <a href={href}>
                <span className="channel-icon"><Icon aria-hidden="true"/></span>
                <span><strong>{label}</strong><span>{display}</span></span>
                <ArrowUpRight aria-hidden="true"/>
              </a>
            </li>
          ))}
        </ul>
      </address>
    </section>
  );
}
