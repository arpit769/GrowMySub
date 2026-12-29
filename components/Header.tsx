"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Brand, links } from "./Brand";
import { Apply } from "./Application";

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  return links.map(([url, label]) => {
    const current = path === url ? "page" : path.startsWith(url + "/") ? "location" : undefined;
    return <Link key={url} href={url} aria-current={current} onNavigate={onNavigate}>{label}</Link>;
  });
}

export function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    navigation.current?.querySelector("a")?.focus({preventScroll: true});
    const desktop = window.matchMedia("(min-width: 640px)");
    function close() { setOpen(false); }
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [open]);

  function switchTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try { localStorage.setItem("growmysub-theme", theme); } catch {}
  }

  return (
    <header onBlur={event => {
      if (event.relatedTarget !== menu.current && !navigation.current?.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }}>
      <div className="wrap navbar">
        <Brand/>
        <nav ref={navigation} id="primary" aria-label="Main navigation" className={open ? "open" : undefined}>
          <NavLinks onNavigate={() => setOpen(false)}/>
        </nav>
        <div className="actions">
          <button className="icon-btn theme" onClick={switchTheme}>
            <span className="show-day"><Moon size={21}/><span className="sr-only">Switch to dark mode</span></span>
            <span className="show-night"><Sun size={21}/><span className="sr-only">Switch to light mode</span></span>
          </button>
          <Apply className="btn ink small" label="Apply now" diagonal/>
        </div>
        <button ref={menu} className="menu icon-btn" type="button" aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="primary" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}
