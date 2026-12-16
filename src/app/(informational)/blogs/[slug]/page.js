import TolaConverter from "../TolaConverter";
import { formatBlogArticle } from "@/lib/blog-reading-format.mjs";
import PledgedGoldChecklist from "../../PledgedGoldChecklist";
import { articleDates } from "@/lib/article-dates.mjs";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import Link from "next/link";
import BlogImage from "../BlogImage";
import { notFound } from "next/navigation";
import { findBlog, publishedBlogs, blogImages, blogImage } from "@/lib/blogs";
import { SITE_URL, jsonLd } from "@/lib/site-seo.mjs";
import ServiceForm from "../../services/ServiceForm";
import styles from "../blogs.module.css";

const articleMetadata = {
  "250-gram-gold-price-today-live-ibja-rate-exact-cash-value": {
    title: "250 Gram Gold Price: IBJA Rate & Seller Checklist",
    description: "Compare 250 gram gold values by purity. See worked cash-value examples and what to check when selling a high-weight lot.",
  },
  "gold-chandraharam": {
    title: "Gold Chandraharam: Designs, Weights & Resale Value",
    description: "Compare chandraharam necklace designs and typical weights. Follow a worked example to understand how the gold content affects resale value.",
  },
  "gold-chandraharam-2": {
    title: "Gold Chandraharam vs Haram: Weight & Selling FAQs",
    description: "Learn how a chandraharam differs from a haram, which designs affect weight and what to check when valuing the necklace for resale.",
  },
};

const guideResources = {
  "Gold loans": ["/services/release-pledged-gold", "See how pledged-gold release assistance works"],
  "Gold purity": ["/how-it-works", "See how gold is tested at a branch"],
  "Gold rates": ["/gold-rate-calculation", "Estimate your gold value by weight and purity"],
  "Gold weights": ["/gold-rate-calculation", "Estimate your gold value by weight and purity"],
  "Selling gold": ["/services/sell-gold", "See what to bring when selling gold"],
};

const localBranchResources = {
  "sell-gold-in-bangalore": ["/branches/karnataka/bengaluru/head-office", "Check Jalahalli head office hours and directions"],
  "sell-gold-in-chennai": ["/branches/tamil-nadu/chennai/t-nagar", "Check T. Nagar branch hours and directions"],
};

export const dynamic = "force-dynamic";
async function resolve(params) {
  const post = await findBlog((await params).slug);
  if (!post || post.status !== "published") notFound();
  return post;
}
export async function generateMetadata({ params }) {
  const post = await resolve(params);
  const image = blogImage(post, await blogImages());
  const weightGuide = /^(60|70|75|80|90|110|150|250|300)-gram-gold-price-today-guide-\d+$/.exec(post.slug);
  const weightRate = /^(60|70|75|80|90|110|150|250|300)-gram-gold-price-today$/.exec(post.slug);
  const pavanGuide = /^([1-9]\d*)-pavan-gold-price-today$/.exec(post.slug);
  const override = articleMetadata[post.slug];
  let title = override?.title ?? post.seoTitle;
  let description = override?.description ?? post.description;
  if (weightGuide && !post.quickAnswer) {
    const grams = weightGuide[1];
    title = `${grams} Grams of Gold: Jewellery Weights & Resale Value`;
    description = `See which jewellery can weigh around ${grams} grams, compare values by purity and learn how to estimate the resale value of your gold.`;
  } else if (weightRate) {
    title = `${weightRate[1]} Gram Gold Price Today: Rate & Cash Value`;
  } else if (pavanGuide) {
    const pavans = Number(pavanGuide[1]);
    description = `Convert ${pavans} pavan to ${pavans * 8} grams of gold, compare values by purity and see how to estimate resale value before visiting a buyer.`;
  }
  return getPageSeoMetadata(`/blogs/${post.slug}`, { title, description, keywords: post.source.keywords.map(item => item.keyword), alternates: { canonical: `/blogs/${post.slug}` }, openGraph: { ...articleDates(post), authors: [`${SITE_URL}/about-us`], type: "article", title, description, url: `/blogs/${post.slug}`, images: [image] } });
}
export default async function ArticlePage({ params }) {
  const post = await resolve(params);
  const images = await blogImages();
  const topicPosts = (await publishedBlogs()).filter(item => item.category === post.category);
  const topicIndex = topicPosts.findIndex(item => item.slug === post.slug);
  const firstRelated = Math.max(0, Math.min(topicIndex - 1, topicPosts.length - 4));
  const related = topicPosts.slice(firstRelated, firstRelated + 4).filter(item => item.slug !== post.slug).slice(0, 3);
  const resource = guideResources[post.category];
  const localBranch = localBranchResources[post.slug];
  const url = `${SITE_URL}/blogs/${post.slug}`;
  const dates = articleDates(post);
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}#organization`, name: "Aryan Gold Buyers", url: SITE_URL },
    { "@type": "Article", "@id": `${url}#article`, datePublished: dates.publishedTime, dateModified: dates.modifiedTime, headline: post.title, description: post.description, mainEntityOfPage: url, image: new URL(blogImage(post, images), SITE_URL).href, publisher: { "@id": `${SITE_URL}#organization` }, author: { "@type": "Organization", name: "Aryan Gold Buyers", url: `${SITE_URL}/about-us` }, articleSection: post.category, inLanguage: "en-IN" },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_URL}/blogs` }, { "@type": "ListItem", position: 3, name: post.title, item: url }] },
  ] };
  return <div className={styles.page}><div className={styles.articleShell}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blogs">Journal</Link><span>/</span><span aria-current="page">{post.category}</span></nav>
    <div className={styles.articleLayout}>
      <aside className={styles.toc}><span className={styles.eyebrow}>IN THIS ARTICLE</span><nav aria-label="Table of contents">{post.headings.slice(0, 18).map(heading => <a href={`#${heading.id}`} key={heading.id}>{heading.title}</a>)}<a href="#article-next-step">Your next step</a></nav><Link className={styles.back} href="/blogs">← Back to the journal</Link></aside>
      <div className={styles.articleCenter}>
        <article className={styles.article}>
          <span className={styles.eyebrow}>{post.category}</span><h1>{post.title}</h1><p className={styles.standfirst}>{post.quickAnswer ?? post.excerpt}</p>
          {post.slug === "sell-gold-in-bangalore" && (
            <nav aria-label="Plan a Bengaluru branch visit">
              <p>Choose a branch for directions and opening hours: <Link href="/branches/karnataka/bengaluru/head-office">Jalahalli head office</Link>, <Link href="/branches/karnataka/bengaluru/jayanagar">Jayanagar</Link>, or <Link href="/branches/karnataka/bengaluru/vijayanagar">Vijayanagar</Link>.</p>
              <p><Link href="/documents">Check what to bring</Link> · <Link href="/services/sell-gold">Request a gold valuation</Link></p>
            </nav>
          )}
          {post.slug === "sell-gold-in-chennai" && (
            <nav aria-label="Plan a Chennai branch visit">
              <p><Link href="/branches/tamil-nadu/chennai/t-nagar">T. Nagar hours and directions</Link> · <Link href="/documents">Check what to bring</Link></p>
              <p><Link href="/gold-rate">Check published gold rates</Link> · <Link href="/services/sell-gold">Request a gold valuation</Link></p>
            </nav>
          )}
          {post.slug === "live-chennai-gold-rate" && (
            <nav aria-label="Check rates and plan a Chennai visit">
              <p><Link href="/gold-rate">Check the latest 22K and 24K rates</Link> · <Link href="/branches/tamil-nadu/chennai/t-nagar">T. Nagar hours and directions</Link></p>
              <p><Link href="/blogs/sell-gold-in-chennai">Read the Chennai selling checklist</Link></p>
            </nav>
          )}
          {post.slug === "22-karat-gold" && <p><Link href="/gold-rate">Check today’s 22K rate per gram</Link></p>}
          {post.quickAnswer && <p><Link href="/gold-rate-calculation">Estimate your gold value in grams or pavan</Link></p>}{post.slug === "tola-to-gram-converter" && <TolaConverter />}<div className={styles.byline}><span>Published by <Link href="/about-us" rel="author">Aryan Gold Buyers</Link></span>{dates.publishedTime && <span>Published <time dateTime={dates.publishedTime}>{new Date(dates.publishedTime).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</time></span>}{dates.modifiedTime && <span>Updated <time dateTime={dates.modifiedTime}>{new Date(dates.modifiedTime).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</time></span>}<span>{post.readMinutes} min read</span></div>
          {post.slug === "how-to-release-pledged-gold" && <div className={styles.prose}>
            <PledgedGoldChecklist />
            <h2>Can you sell pledged gold?</h2>
            <p>Once your lender releases the jewellery, you can ask for a gold valuation and decide whether to sell. If you need help before the release, check your lender’s payoff amount and ask our team about eligibility and the terms of assistance.</p>
            <p>Need help with gold loan closure in Bengaluru? <Link href="/services/release-pledged-gold">Request pledged-gold release assistance</Link> for eligible bank or NBFC pledges.</p>
          </div>}
          <figure className={styles.articleCover}><div className={styles.heroImage}><BlogImage src={blogImage(post, images)} alt={post.imageAlt ?? post.title} sizes="(max-width: 800px) 90vw, (max-width: 1200px) 65vw, 55vw" hero /></div>
          {post.imageCreditUrl && <figcaption><a href={post.imageCreditUrl}>Illustrative photo via Pexels</a></figcaption>}
          </figure>
          <p className={styles.rateNote}>Rates and calculations in this guide are illustrative. <Link href="/gold-rate">Check our published rates</Link> and confirm your offer after physical evaluation.</p>
          <div className={styles.prose} dangerouslySetInnerHTML={{ __html: formatBlogArticle(post.html) }} />
          {resource && post.slug !== "how-to-release-pledged-gold" && <p className={styles.rateNote}><Link href={resource[0]}>{resource[1]}</Link>.</p>}
          {localBranch && <p className={styles.rateNote}><Link href={localBranch[0]}>{localBranch[1]}</Link>.</p>}
          <section id="article-next-step" className={styles.articleCta}><span className={styles.eyebrow}>YOUR NEXT STEP</span><h2>Let’s talk about<br />your gold.</h2><p>Get a personal valuation and understand your offer before deciding to sell.</p><div><a href="tel:+919117125555">Call +91 9117 125 555 ↗</a><Link href="/branches">Find a branch →</Link></div></section>
        </article>
        {related.length > 0 && <section className={styles.related}><span className={styles.eyebrow}>CONTINUE READING</span><h2>More guides on {post.category.toLowerCase()}</h2><ul className={styles.relatedLinks}>{related.map(item => <li key={item.slug}><Link href={`/blogs/${item.slug}`}>{item.title}</Link></li>)}</ul></section>}
      </div>
      <div className={styles.valuation}><ServiceForm service="sell-gold" blogId={post.id} /></div>
    </div>
  </div></div>;
}
