import Link from "next/link";

export function Brand() {
  return <Link className="brand" href="/#top" aria-label="GrowMySub home">
    <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
      <path fill="var(--orange)" d="M1 16 16 2q2-2 4 0l15 14q2 2-1 2h-7v11a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V18H2q-3 0-1-2Z"/>
      <path d="M13 21q5 6 10 0" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    </svg>
    GrowMySub
  </Link>
}

export const links = [
  ["/#pricing", "Growth plans"],
  ["/contact", "Contact"],
  ["/#how", "How it works"],
  ["/#results", "Results"],
  ["/#faq", "FAQ"],
  ["/blog", "Blog"]
];

export function RedditIcon() {
  return <svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true">
    <circle cx="16" cy="16" r="16" fill="#ff5015" />
    <g fill="white">
      <path d="m16 13 1.7-7 6 1.2" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="24" cy="7.3" r="2"/><circle cx="7" cy="16" r="3"/><circle cx="25" cy="16" r="3"/>
      <ellipse cx="16" cy="18.6" rx="10.3" ry="7.2"/>
    </g>
    <g fill="#ff5015"><circle cx="12" cy="18" r="1.7"/><circle cx="20" cy="18" r="1.7"/></g>
    <path d="M12 21.7q4 3.1 8 0" stroke="#ff5015" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
  </svg>
}
