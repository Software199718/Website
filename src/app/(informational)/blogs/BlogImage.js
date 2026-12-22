"use client";

import { getImageProps } from "next/image";
import { preload } from "react-dom";

const cardWidths = new Set([256, 384, 640, 828, 1080, 1440, 1920]);
const heroWidths = new Set([384, 640, 828, 1080, 1440, 1920, 2560]);

export default function BlogImage({ src, alt, sizes, hero = false }) {
  const widths = hero ? heroWidths : cardWidths;
  // These original files are smaller than the largest Next image variants.
  const maxWidth = src === "/experience-security.webp" ? 828
    : src === "/buy-gold-bars.webp" || src.startsWith("/journal-pexels/") ? 1440
    : 2560;
  const { props } = getImageProps({
    src,
    alt,
    sizes,
    fill: true,
    loading: hero ? "eager" : "lazy",
    fetchPriority: hero ? "high" : undefined,
  });
  const srcSet = props.srcSet?.split(", ").filter(candidate => {
    const width = Number.parseInt(candidate.split(" ").at(-1), 10);
    return widths.has(width) && width <= maxWidth;
  }).join(", ");
  const imageSrcSet = srcSet || props.srcSet;
  const imageSrc = srcSet?.split(", ").at(-1)?.split(" ")[0] || props.src;

  if (hero) {
    preload(imageSrc, { as: "image", imageSrcSet, imageSizes: sizes, fetchPriority: "high" });
  }

  // Next generates optimized URLs. Emit only the size candidates this layout uses.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} src={imageSrc} alt={alt} srcSet={imageSrcSet} />;
}
