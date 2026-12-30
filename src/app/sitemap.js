import { getBranches, getSeoPages } from "@/lib/admin-db";
import { branchPath } from "@/lib/branch-links.mjs";
import { SITE_URL, PUBLIC_ROUTES } from "@/lib/site-seo.mjs";
import { isSitemapIndexable } from "@/lib/seo-indexing.mjs";
import { CITY_ROUTES } from "@/lib/city-seo.mjs";
import { articleDates } from "@/lib/article-dates.mjs";
import { publishedBlogs } from "@/lib/blogs";

export const dynamic = "force-dynamic";
export default async function sitemap() {
  const [branches, overrides, blogs] = await Promise.all([getBranches(true), getSeoPages(), publishedBlogs()]);
  const dates = new Map(blogs.map(post => {
    const { modifiedTime, publishedTime } = articleDates(post);
    return ["/blogs/" + post.slug, modifiedTime || publishedTime];
  }));
  const routes = [...PUBLIC_ROUTES, ...CITY_ROUTES, ...(blogs.length ? ["/blogs"] : []), ...blogs.map(post => "/blogs/" + post.slug), ...branches.map(branchPath)];
  return [...new Set(routes)].filter(route => isSitemapIndexable(route, overrides))
    .map(route => ({ url: new URL(route, SITE_URL).href, lastModified: dates.get(route) }));
}
