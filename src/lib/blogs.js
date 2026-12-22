import { cache } from "react";
import { getBlogImages } from "./admin-db";
import { editorialPosts } from "./editorial-posts.mjs";

export const blogDataset = cache(async () => ({ posts: editorialPosts, source: { url: "", status: "editorial" } }));
export async function allBlogs() { return (await blogDataset()).posts; }
export const blogImages = cache(async () => {
  try { return new Map((await getBlogImages()).map(row => [row.slug, row.filename])); }
  catch (error) { console.warn("Blog images unavailable:", error.code || error.message); return new Map(); }
});
export async function publishedBlogs() {
  return (await allBlogs()).filter(post => post.status === "published");
}
export async function findBlog(slug) { return (await allBlogs()).find(post => post.slug === slug); }
const defaults = { "Gold loans": "/service-pledged-gold.webp", "Gold purity": "/buy-gold-jewellery.webp", "Gold weights": "/buy-gold-coins.webp", "Gold investment": "/buy-gold-bars.webp", "Gold rates": "/buy-gold-bars.webp", "Selling gold": "/buy-old-gold.webp" };
export function blogImage(post, images) {
  const uploadedImage = images.get(post.slug);
  if (uploadedImage) return `/api/blog-images/${uploadedImage}`;
  if (post.image === null) return null;
  return post.image || defaults[post.category] || "/buy-gold-bars.webp";
}
export function blogSummary(post) {
  return { id: post.id, slug: post.slug, title: post.title, category: post.category, excerpt: post.excerpt, readMinutes: post.readMinutes, status: post.status };
}
