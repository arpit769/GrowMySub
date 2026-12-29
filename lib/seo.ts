import type { Metadata } from "next";

export const site = new URL("https://growmysub.com");
export const absolute = (path: string) => new URL(path, site).href;
export const organization = {
  "@type": "Organization",
  "@id": absolute("/#organization"),
  name: "GrowMySub",
  url: site.href
};

type PageInfo = {
  path: string;
  title: string;
  description: string;
  image?: string;
  alt?: string;
  modified?: string;
};

export function pageMetadata({path, title, description, image, alt, modified}: PageInfo): Metadata {
  const images = image ? [{ url: absolute(image), width: 1200, height: 630, alt: alt ?? title }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: absolute(path) },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      title, description, url: absolute(path), siteName: organization.name, images,
      ...(modified ? {type: "article" as const, modifiedTime: modified} : {type: "website" as const})
    },
    twitter: { card: images ? "summary_large_image" : "summary", title, description, images }
  };
}
