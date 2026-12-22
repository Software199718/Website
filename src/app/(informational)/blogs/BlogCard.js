"use client";

import Link from "next/link";
import BlogImage from "./BlogImage";
import styles from "./blogs.module.css";

export default function BlogCard({ slug, title, excerpt, category, readMinutes, image }) {
  return <article className={styles.card}>
    {image && <div className={styles.cardImage}><BlogImage src={image} alt="" sizes="(max-width: 500px) calc(100vw - 36px), (max-width: 1000px) calc(50vw - 30px), (max-width: 1624px) calc(33.33vw - 36px), 506px" /></div>}
    <div className={styles.cardCopy}>
      <span className={styles.tag}>{category}</span>
      <h2><Link href={`/blogs/${slug}`} className={styles.cardLink}>{title}</Link></h2>
      <p>{excerpt}</p>
      <div className={styles.cardMeta}><span>{readMinutes} min read</span><span className={styles.cardAction} aria-hidden="true">Read article ↗</span></div>
    </div>
  </article>;
}
