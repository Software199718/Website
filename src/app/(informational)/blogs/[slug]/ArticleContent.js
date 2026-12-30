"use client";

import Link from "next/link";
import TolaConverter from "../TolaConverter";
import PledgedGoldChecklist from "../../PledgedGoldChecklist";
import BlogImage from "../BlogImage";
import ServiceForm from "../../services/ServiceForm";
import styles from "../blogs.module.css";

// Next renders this markup on the server for the first response. Serialize only the
// article's data and let this shared component handle its presentation and hydration.
export default function ArticleContent({ post, image, related, resource, localBranch, dates, weightEstimate }) {
  return <div className={styles.page}><div className={styles.articleShell}>
    <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link prefetch={false} href="/">Home</Link><span>/</span><Link prefetch={false} href="/blogs">Journal</Link><span>/</span><span aria-current="page">{post.category}</span></nav>
    <div className={styles.articleLayout}>
      <aside className={styles.toc}><span className={styles.eyebrow}>IN THIS ARTICLE</span><nav aria-label="Table of contents">{post.headings.slice(0, 18).map(heading => <a href={`#${heading.id}`} key={heading.id}>{heading.title}</a>)}<a href="#article-next-step">Your next step</a></nav><Link prefetch={false} className={styles.back} href="/blogs">← Back to the journal</Link></aside>
      <div className={styles.articleCenter}>
        <article className={styles.article}>
          <span className={styles.eyebrow}>{post.category}</span><h1>{post.title}</h1><p className={styles.standfirst}>{post.quickAnswer ?? post.excerpt}</p>
          {post.slug === "70-gram-gold-price-today-guide-334" && (
            <p><Link prefetch={false} href="/blogs/70-gram-gold-price-today">See today’s 70 gram gold price in India for 24K, 22K and 18K</Link></p>
          )}
          {post.slug === "gold-weight-conversion-chart" && (
            <p><Link href="#weight-reference">View the conversion chart</Link> · <Link href="/gold-rate-calculation">Calculate your gold value</Link> · <Link href="/blogs/tola-to-gram-converter">Convert tola to grams</Link></p>
          )}
          {post.slug === "gold-rate-weekends-bank-holidays" && (
            <p><Link href="/gold-rate">Check the latest gold rate and date</Link> · <Link href="/branches">See branch hours</Link></p>
          )}
          {post.slug === "gold-weight-units-india" && (
            <p><Link href="#kasulu-in-grams">See the kasulu weight table</Link> · <Link href="/gold-rate-calculation">Estimate gold value in grams</Link></p>
          )}
          {post.slug === "995-gold-meaning" && (
            <p><Link href="#price-difference">Compare 995 and 999 prices</Link> · <Link href="/gold-rate">Check Aryan’s published rates</Link></p>
          )}
          {weightEstimate}
          {post.slug === "sell-gold-in-bangalore" && (
            <nav aria-label="Plan a Bengaluru branch visit">
              <p>Choose a branch for directions and opening hours: <Link prefetch={false} href="/branches/karnataka/bengaluru/head-office">Jalahalli head office</Link>, <Link prefetch={false} href="/branches/karnataka/bengaluru/jayanagar">Jayanagar</Link>, or <Link prefetch={false} href="/branches/karnataka/bengaluru/vijayanagar">Vijayanagar</Link>.</p>
              <p><Link prefetch={false} href="/documents">Check what to bring</Link> · <Link prefetch={false} href="/services/sell-gold">Request a gold valuation</Link></p>
            </nav>
          )}
          {post.slug === "sell-gold-in-chennai" && (
            <nav aria-label="Plan a Chennai branch visit">
              <p><Link prefetch={false} href="/branches/tamil-nadu/chennai/t-nagar">T. Nagar hours and directions</Link> · <Link prefetch={false} href="/documents">Check what to bring</Link></p>
              <p><Link prefetch={false} href="/gold-rate">Check published gold rates</Link> · <Link prefetch={false} href="/services/sell-gold">Request a gold valuation</Link></p>
            </nav>
          )}
          {post.slug === "live-chennai-gold-rate" && (
            <nav aria-label="Check rates and plan a Chennai visit">
              <p><Link prefetch={false} href="/gold-rate">Check the latest 22K and 24K rates</Link> · <Link prefetch={false} href="/branches/tamil-nadu/chennai/t-nagar">T. Nagar hours and directions</Link></p>
              <p><Link prefetch={false} href="/blogs/sell-gold-in-chennai">Read the Chennai selling checklist</Link></p>
            </nav>
          )}
          {post.slug === "22-karat-gold" && <p><Link prefetch={false} href="/gold-rate">Check today’s 22K rate per gram</Link></p>}
          {post.quickAnswer && <p><Link prefetch={false} href="/gold-rate-calculation">Estimate your gold value in grams or pavan</Link></p>}{post.slug === "tola-to-gram-converter" && <TolaConverter />}<div className={styles.byline}><span>Published by <Link prefetch={false} href="/about-us" rel="author">Aryan Gold Buyers</Link></span>{dates.publishedTime && <span>Published <time dateTime={dates.publishedTime}>{new Date(dates.publishedTime).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</time></span>}{dates.modifiedTime && <span>Updated <time dateTime={dates.modifiedTime}>{new Date(dates.modifiedTime).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</time></span>}<span>{post.readMinutes} min read</span></div>
          {post.slug === "how-to-release-pledged-gold" && <div className={styles.prose}>
            <PledgedGoldChecklist />
            <h2>Can you sell pledged gold?</h2>
            <p>Once your lender releases the jewellery, you can ask for a gold valuation and decide whether to sell. If you need help before the release, check your lender’s payoff amount and ask our team about eligibility and the terms of assistance.</p>
            <p>Need help with gold loan closure in Bengaluru? <Link prefetch={false} href="/services/release-pledged-gold">Request pledged-gold release assistance</Link> for eligible bank or NBFC pledges.</p>
          </div>}
          {image && <figure className={styles.articleCover}><div className={styles.heroImage}><BlogImage src={image} alt={post.imageAlt ?? post.title} sizes="(max-width: 800px) 90vw, (max-width: 1200px) 65vw, 55vw" hero /></div>
          {post.imageCreditUrl && <figcaption>Illustrative photo via Pexels</figcaption>}
          </figure>}
          <p className={styles.rateNote}>Rates and calculations in this guide are illustrative. <Link prefetch={false} href="/gold-rate">Check our published rates</Link> and confirm your offer after physical evaluation.</p>
          <div className={styles.prose} dangerouslySetInnerHTML={{ __html: post.html }} />
          {resource && post.slug !== "how-to-release-pledged-gold" && <p className={styles.rateNote}><Link prefetch={false} href={resource[0]}>{resource[1]}</Link>.</p>}
          {localBranch && <p className={styles.rateNote}><Link prefetch={false} href={localBranch[0]}>{localBranch[1]}</Link>.</p>}
          <section id="article-next-step" className={styles.articleCta}><span className={styles.eyebrow}>YOUR NEXT STEP</span><h2>Let’s talk about<br />your gold.</h2><p>Get a personal valuation and understand your offer before deciding to sell.</p><div><a href="tel:+919117125555">Call +91 9117 125 555 ↗</a><Link prefetch={false} href="/branches">Find a branch →</Link></div></section>
        </article>
        {related.length > 0 && <section className={styles.related}><span className={styles.eyebrow}>CONTINUE READING</span><h2>More guides on {post.category.toLowerCase()}</h2><ul className={styles.relatedLinks}>{related.map(item => <li key={item.slug}><Link prefetch={false} href={`/blogs/${item.slug}`}>{item.title}</Link></li>)}</ul></section>}
      </div>
      <div className={styles.valuation}><ServiceForm service="sell-gold" blogId={post.id} /></div>
    </div>
  </div></div>;
}
