import { connection } from "next/server";
import { Header, NavLinks } from "@/components/Header";
import { Brand } from "@/components/Brand";
import { ApplicationProvider } from "@/components/Application";
import { DISCORD } from "@/lib/plans";
import { applicationMode } from "@/lib/mode";
import { site } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: site,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

const theme = `try{if(localStorage.getItem("growmysub-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}`;

export default async function Layout({ children }: { children: React.ReactNode }) {
  await connection();
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: theme }} /></head>
      <body>
        <ApplicationProvider mode={applicationMode()}>
          <a className="skip" href="#main">Skip to content</a>
          <div id="top"/>
          <Header/>
          <main id="main">
            {children}
          </main>
          <footer>
            <div className="wrap">
              <div className="foot-links">
                <Brand/>
                <nav aria-label="Footer"><NavLinks/></nav>
                <a className="text-link" href={DISCORD} target="_blank" rel="noopener noreferrer">Discord <ArrowUpRight size={17}/></a>
              </div>
              <div className="fine"><span>© {new Date().getFullYear()} GrowMySub</span><span>GrowMySub is independent and is not affiliated with Reddit, Inc.</span></div>
            </div>
          </footer>
        </ApplicationProvider>
      </body>
    </html>
  );
}
