import { getSearchIndex } from "@/lib/search-index";

// Rebuilt at most once a day (admin saves refresh it immediately via revalidateTag).
export const revalidate = 86400;

/** The header search index (pages, products, blog posts). Filtering happens in the browser. */
export async function GET() {
  return Response.json(await getSearchIndex());
}
