import { permanentRedirect } from "next/navigation";
import { featured } from "@/lib/featured";
import { getGuide } from "@/lib/guides";

// Keep old social preview links working after moving to static, crawlable images.
export async function GET(_request: Request, { params }: { params: Promise<{slug: string}> }) {
  const guide = getGuide((await params).slug);
  if (!guide) return new Response(null, { status: 404 });
  permanentRedirect(featured(guide.slug).image);
}
