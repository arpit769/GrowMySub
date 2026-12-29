import artwork from "./artwork.json";

export function featured(slug: string) {
  const art = artwork[slug as keyof typeof artwork];
  if (!art) throw new Error("Missing illustration for " + slug);
  return { image: "/guides/" + slug + ".png", alt: art.alt };
}
