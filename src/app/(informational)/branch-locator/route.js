import { SITE_URL } from "@/lib/site-seo.mjs";

export function GET(request) {
  const target = new URL("/branches", SITE_URL);
  target.search = new URL(request.url).search;
  return Response.redirect(target, 301);
}
