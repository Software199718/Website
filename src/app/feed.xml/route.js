import { articleDates } from "@/lib/article-dates.mjs";
import { publishedBlogs } from "@/lib/blogs";
import { SITE_URL } from "@/lib/site-seo.mjs";

const special = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
function xml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => special[character]);
}
export async function GET() {
  const posts = (await publishedBlogs()).map(post => ({
    post,
    published: articleDates(post).publishedTime,
  })).sort((a, b) => (Date.parse(b.published) || 0) - (Date.parse(a.published) || 0)).slice(0, 30);

  const items = posts.map(({ post, published }) => {
    const url = xml(SITE_URL + "/blogs/" + encodeURIComponent(post.slug));
    const pubDate = published ? "<pubDate>" + new Date(published).toUTCString() + "</pubDate>" : "";
    return "<item><title>" + xml(post.title) + "</title><link>" + url + "</link><guid>" + url +
      "</guid><description>" + xml(post.excerpt || post.description) + "</description>" + pubDate + "</item>";
  });
  const base = xml(SITE_URL);
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>' +
    "<title>Aryan Gold Buyers Journal</title><link>" + base + "/blogs</link>" +
    "<description>Gold selling, valuation, rates and pledged gold guides.</description>" +
    '<language>en-IN</language><atom:link href="' + base + '/feed.xml" rel="self" type="application/rss+xml" />\n' +
    items.join("\n") + "\n</channel></rss>\n";

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=900",
    },
  });
}
