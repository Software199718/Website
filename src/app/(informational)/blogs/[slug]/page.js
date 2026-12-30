import trackerMetadata from "@/lib/tracker-meta.json";
import ArticleContent from "./ArticleContent";
import { formatBlogArticle } from "@/lib/blog-reading-format.mjs";
import { articleSeoDescriptions } from "@/lib/article-seo-descriptions.mjs";
import { articleSeoTitles } from "@/lib/article-seo-titles.mjs";
import { articleDates } from "@/lib/article-dates.mjs";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findBlog, publishedBlogs, blogImages, blogImage } from "@/lib/blogs";
import { SITE_URL, jsonLd } from "@/lib/site-seo.mjs";
import { getPublishedRates } from "@/lib/published-rates";
import { formatRateUpdatedAtIst } from "@/lib/rate-freshness.mjs";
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

const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

async function WeightRateEstimate({ slug }) {
  const match = /^(\d+)-gram-gold-(?:price|rate)(?:-today)?$/.exec(slug);
  if (slug === "22k-gold-selling-price-vs-exchange-credit") {
    const publication = await getPublishedRates();
    const updatedAt = formatRateUpdatedAtIst(publication?.updatedAt);
    const rate = publication?.rates?.[22];
    if (!updatedAt || !Number.isFinite(rate) || rate <= 0) return null;
    return <section className={styles.prose} aria-labelledby="rate-22k">
      <h2 id="rate-22k">22 carat gold rate {publication.status.fresh ? "today" : "at the last update"}</h2>
      <p>Aryan Gold Buyers’ reference rate for 22K (916) gold is <strong>{currency.format(rate)} per gram</strong> or <strong>{currency.format(rate * 10)} per 10 grams</strong>. Updated {updatedAt}.</p>
      <p>Multiply the rate by the net weight of your tested 22K gold. For jewellery with stones, use the gold weight alone. Check <Link href="/gold-rate">today’s gold rates</Link> or <Link href="/gold-rate-calculation">estimate your jewellery’s value</Link> before comparing offers.</p>
    </section>;
  }
  if (!match) return null;
  const grams = Number(match[1]);
  const publication = await getPublishedRates();
  const updatedAt = formatRateUpdatedAtIst(publication?.updatedAt);
  if (!publication || !updatedAt) return null;
  return <section className={styles.prose} aria-labelledby="weight-rate-estimate">
    <h2 id="weight-rate-estimate">{grams} gram gold value at our {publication.status.fresh ? "current" : "latest published"} reference rates</h2>
    <p>Rate updated {updatedAt}. The table shows an indicative value for {grams} eligible grams of gold of a single tested purity. Each amount is calculated by multiplying the published rate for that karat by {grams}.</p>
    <table><thead><tr><th scope="col">Purity</th><th scope="col">Rate per gram</th><th scope="col">Estimate for {grams} g</th></tr></thead><tbody>{[24, 22, 18].map(karat => <tr key={karat}><th scope="row">{karat}K</th><td>{currency.format(publication.rates[karat])}</td><td>{currency.format(grams * publication.rates[karat])}</td></tr>)}</tbody></table>
    <p>{grams} grams is {grams / 8} pavan when one pavan is eight grams. To see how a different eligible weight or purity affects your estimate, use the <Link href="/gold-rate-calculation">gold value calculator</Link>. For a jewellery lot containing stones, different alloys or non-gold fittings, ask the branch to confirm each eligible weight before relying on a figure.</p>
    <p>These are reference calculations. Compare the amount payable for your assessed items and confirm the buying rate directly at the time of valuation. <Link href="/branches">Find your nearest Aryan branch</Link> to discuss an individual offer.</p>
  </section>;
}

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
  let title = override?.title ?? (post.seoTitle?.trim() || post.title);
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
  if (title === post.title && articleSeoTitles[post.slug]) title = articleSeoTitles[post.slug];
  if (articleSeoDescriptions[post.slug]) description = articleSeoDescriptions[post.slug];
  const tracked = trackerMetadata[post.slug];
  title = tracked?.title ?? title;
  description = tracked?.description ?? description;
  return getPageSeoMetadata(`/blogs/${post.slug}`, { title, description, keywords: post.source.keywords.map(item => item.keyword), alternates: { canonical: `/blogs/${post.slug}` }, openGraph: { ...articleDates(post), authors: [`${SITE_URL}/about-us`], type: "article", title, description, url: `/blogs/${post.slug}`, ...(image ? { images: [image] } : {}) } });
}
export default async function ArticlePage({ params }) {
  const post = await resolve(params);
  const images = await blogImages();
  const image = blogImage(post, images);
  const topicPosts = (await publishedBlogs()).filter(item => item.category === post.category);
  const topicIndex = topicPosts.findIndex(item => item.slug === post.slug);
  const firstRelated = Math.max(0, Math.min(topicIndex - 1, topicPosts.length - 4));
  const related = topicPosts.slice(firstRelated, firstRelated + 4).filter(item => item.slug !== post.slug).slice(0, 3);
  const resource = guideResources[post.category];
  const localBranch = localBranchResources[post.slug];
  const url = `${SITE_URL}/blogs/${post.slug}`;
  const dates = articleDates(post);
  const metadata = await generateMetadata({ params });
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", "@id": `${url}#article`, datePublished: dates.publishedTime, dateModified: dates.modifiedTime, headline: post.title, description: metadata.description, mainEntityOfPage: url, ...(image ? { image: new URL(image, SITE_URL).href } : {}), publisher: { "@id": `${SITE_URL}#organization` }, author: { "@id": `${SITE_URL}#organization` }, articleSection: post.category, inLanguage: "en-IN" },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_URL}/blogs` }, { "@type": "ListItem", position: 3, name: post.title, item: url }] },
  ] };
  const article = {
    id: post.id, slug: post.slug, title: post.title, category: post.category,
    quickAnswer: post.quickAnswer, excerpt: post.excerpt, readMinutes: post.readMinutes,
    headings: post.headings.slice(0, 18), imageAlt: post.imageAlt,
    imageCreditUrl: post.imageCreditUrl, html: formatBlogArticle(post.html),
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <ArticleContent
      post={article}
      image={image}
      related={related.map(({ slug, title }) => ({ slug, title }))}
      resource={resource}
      localBranch={localBranch}
      dates={dates}
      weightEstimate={<WeightRateEstimate slug={post.slug} />}
    />
  </>;
}
