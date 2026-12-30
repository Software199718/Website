import { completeSocialMetadata } from "@/lib/social-metadata.mjs";
import { BLOG_PAGE_SIZE } from "@/lib/seo-indexing.mjs";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { publishedBlogs, blogImages, blogImage } from "@/lib/blogs";
import BlogCard from "./BlogCard";
import styles from "./blogs.module.css";

export const dynamic = "force-dynamic";
export async function generateMetadata({ searchParams }) {
  const query = await searchParams;
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const firstArticle = (page - 1) * BLOG_PAGE_SIZE + 1;
  const hasArticles = (await publishedBlogs()).length > 0;
  const description = page > 1
    ? `Browse page ${page} of the Aryan Gold Journal, starting with article ${firstArticle}. Find guides on gold valuation, purity, weights and selling gold.`
    : hasArticles
      ? "Practical guides to selling gold, understanding purity and weights, gold rates and pledged gold."
      : "Prepare for a gold valuation with Aryan Gold Buyers. Check what to bring, how gold is weighed and tested, and what to ask before accepting an offer.";
  const hasCategory = query.category !== undefined;
  const alternates = {
    types: { "application/rss+xml": "https://aryangoldbuyers.com/feed.xml" },
  };
  if (!hasCategory) {
    alternates.canonical = page > 1 ? `/blogs?page=${page}` : "/blogs";
  }
  return completeSocialMetadata({
    title: `${page > 1 ? `Page ${page} | ` : ""}Gold Guides & Insights | Aryan Gold Buyers`,
    description,
    alternates,
    ...(query.q || hasCategory ? { robots: { index: false, follow: true } } : {}),
  });
}
export default async function BlogsPage({ searchParams }) {
  const query = await searchParams;
  const search = typeof query.q === "string" ? query.q.trim().slice(0, 200) : "";
  const category = typeof query.category === "string" ? query.category : "";
  const [posts, images] = await Promise.all([publishedBlogs(), blogImages()]);
  const categories = [...new Set(posts.map(post => post.category))].sort();
  const filtered = posts.filter(post => (!category || post.category === category) && (!search || `${post.title} ${post.excerpt}`.toLowerCase().includes(search.toLowerCase())));
  const pages = Math.max(1, Math.ceil(filtered.length / BLOG_PAGE_SIZE));
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  if (page > pages) notFound();
  if (typeof query.page === "string" && /^\d+$/.test(query.page) && (page === 1 || query.page !== String(page))) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
      if (key === "page") continue;
      for (const item of Array.isArray(value) ? value : [value]) {
        if (typeof item === "string") params.append(key, item);
      }
    }
    if (page > 1) params.set("page", String(page));
    permanentRedirect(params.size ? `/blogs?${params}` : "/blogs");
  }
  if (!posts.length) return <div className={styles.page}><div className={styles.shell}>
    <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Journal</span></nav>
    <header className={styles.intro}><div><h1>Gold guides &amp; insights</h1><p>What to check before getting your jewellery valued or selling it.</p></div></header>
    <section className={styles.prose} aria-labelledby="valuation-preparation">
      <h2 id="valuation-preparation">Prepare for a branch valuation</h2>
      <p>Bring the jewellery you want assessed and check the <Link href="/documents">list of documents to bring</Link> before leaving. If your purchase invoice is missing, call the branch first and explain what records you have. Use the <Link href="/branches#branch-map">branch locator</Link> to confirm opening hours and get directions.</p>
      <h2>Use the rate and weight for an estimate</h2>
      <p>Check the time shown on the <Link href="/gold-rate">published gold rates</Link> and choose the rate for your item’s purity. For example, a 916 hallmark indicates 22-karat gold. If a bill lists the weight in pavan, one pavan equals eight grams. The <Link href="/gold-rate-calculation">gold calculator</Link> accepts grams or pavan. Where an item has stones or non-gold fittings, the gold weight used in the offer may be lower than the total weight on a scale.</p>
      <h2>Compare offers using the same details</h2>
      <p>Ask each buyer what weight, purity and rate they used. Confirm any adjustments, the final amount you would receive and when payment would be made. Read <Link href="/how-it-works">how an Aryan Gold Buyers valuation works</Link> before your visit. If a lender still holds your jewellery, ask for the current payoff amount and release requirements before making a <Link href="/services/release-pledged-gold">pledged-gold enquiry</Link>.</p>
      <p><a href="/feed.xml">Subscribe via RSS</a></p>
    </section>
  </div></div>;
  const start = (page - 1) * BLOG_PAGE_SIZE;
  const href = (nextPage, nextCategory = category) => {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (nextCategory) params.set("category", nextCategory);
    if (nextPage > 1) params.set("page", String(nextPage));
    return `/blogs${params.size ? `?${params}` : ""}`;
  };
  return <div className={styles.page}><div className={styles.shell}>
    <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Journal</span></nav>
    <header className={styles.intro}>
      <h1>Gold guides <em>&amp; insights.</em>{page > 1 && !category && !search ? ` – Page ${page}` : ""}</h1>
      <p>Explore gold rates, valuation, selling and local branch guides.</p>
    </header>
    {page === 1 && !category && !search && <nav className={styles.topics} aria-label="Popular gold guides">
      <Link href="/blogs/sell-gold-in-bangalore">Selling gold in Bengaluru</Link>
      <Link href="/blogs/sell-gold-in-chennai">Selling gold in Chennai</Link>
      <Link href="/blogs/gold-weight-conversion-chart">Gold weight conversion chart</Link>
      <Link href="/blogs/tola-to-gram-converter">Tola to gram converter</Link>
      <Link href="/blogs/how-to-release-pledged-gold">How to release pledged gold</Link>
      <Link href="/blogs/sovereign-gold-bond">Sovereign gold bond redemption guide</Link>
    </nav>}
    <div className={styles.filters}>
      <form action="/blogs" className={styles.search}>
        <label htmlFor="blog-search">Find an article</label>
        <div>
          <input id="blog-search" name="q" defaultValue={search} placeholder="Search the journal…" type="search" />
          {category && <input type="hidden" name="category" value={category} />}
          <button type="submit">Search</button>
        </div>
      </form>
      <a className={styles.rssLink} href="/feed.xml">Subscribe via RSS</a>
      <nav className={styles.topics} aria-label="Article topics">
        <Link href={href(1, "")} aria-current={!category ? "page" : undefined}>All articles</Link>
        {categories.map(name => <Link key={name} href={href(1, name)} aria-current={category === name ? "page" : undefined}>{name}</Link>)}
      </nav>
    </div>

    <section aria-labelledby="articles-heading">
      <div className={styles.listHeading}>
        <h2 id="articles-heading">{category || "All articles"}</h2>
        <span>{filtered.length ? `Showing ${start + 1}–${Math.min(start + BLOG_PAGE_SIZE, filtered.length)} of ${filtered.length} articles` : "No matching articles"}</span>
      </div>
      {filtered.length ? <div className={styles.grid}>{filtered.slice(start, start + BLOG_PAGE_SIZE).map(post => <BlogCard key={post.slug} slug={post.slug} title={post.title} excerpt={post.excerpt} category={post.category} readMinutes={post.readMinutes} image={blogImage(post, images)} />)}</div> : <div className={styles.empty}><h3>No articles found</h3><p>Try a different search or browse all topics.</p><Link href="/blogs">View all articles →</Link></div>}
      {pages > 1 && <nav className={styles.pagination} aria-label="Article pages">
        {page > 1 && <Link href={href(page - 1)} rel="prev">← Previous</Link>}
        <span>Page {page} of {pages}</span>
        {page < pages && <Link href={href(page + 1)} rel="next">Next →</Link>}
        {page === 1 && !category && !search && pages > 2 && <Link href={href(pages)}>Last page</Link>}
      </nav>}
    </section>
    {page === 1 && !category && !search && <section className={styles.intro} aria-labelledby="journal-reading-guide"><div><h2 id="journal-reading-guide">Choose a gold guide for your question</h2>
      <p>If you have jewellery you are considering selling, start with the <Link href="/blogs/sell-gold-in-bangalore">Bengaluru selling guide</Link> or the <Link href="/blogs/sell-gold-in-chennai">Chennai guide</Link>. These articles help you prepare for a branch visit and discuss the offer. If you already have a quotation, look for the articles on measured gold weight, different purity readings and comparing quotes. Keep the item weight and karat separate from the amount you expect to be paid.</p>
      <p>For questions about converting a weight on a bill, our <Link href="/blogs/gold-weight-conversion-chart">gold weight conversion chart</Link> explains common units, and the <Link href="/blogs/tola-to-gram-converter">tola converter</Link> calculates grams. After converting, use our <Link href="/gold-rate-calculation">gold value calculator</Link> for an indicative estimate. A weight conversion cannot tell you an item’s tested purity or eligible weight, so confirm both during evaluation.</p>
      <p>If the jewellery is pledged, read the <Link href="/blogs/how-to-release-pledged-gold">pledged gold release guide</Link> and find out which closure details and documents you need to discuss with your lender before arranging a valuation. For personal valuation enquiries, check our <Link href="/documents">document checklist</Link> and choose a branch through the <Link href="/branches#branch-map">branch locator</Link>. Search the journal above for a specific jewellery type, purity grade, gold rate or local guide. You can combine a topic with a search term, for example searching for a bracelet in the Selling gold category or searching for pavan in Gold weights. Open the article that matches your question and follow the links to the relevant service or calculator. Check the publication date and current reference rates when comparing examples that use illustrative prices.</p></div></section>}
  </div></div>;
}
