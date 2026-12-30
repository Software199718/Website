"use client";

import { getImageProps } from "next/image";
import { preload } from "react-dom";
import imageDescriptions from "./image-descriptions.json";
import thumbnailFraming from "./thumbnail-framing.json";

const cardWidths = new Set([256, 384, 640, 828, 1080, 1440, 1920]);
const heroWidths = new Set([384, 640, 828, 1080, 1440, 1920, 2560]);

export default function BlogImage({ src, alt, sizes, hero = false }) {
  const framing = hero ? undefined : thumbnailFraming[src];
  const preserve = !hero && framing?.preserve === true;
  const widths = hero ? heroWidths : cardWidths;
  // These original files are smaller than the largest Next image variants.
  const maxWidth = src === "/experience-security.webp" ? 828
    : src === "/buy-gold-bars.webp" || src.startsWith("/journal-pexels/") ? 1440
    : 2560;
  const compactPortrait = preserve && [
    "/journal-covers-pexels/7314466.webp",
    "/journal-covers-pexels/13677913.webp",
  ].includes(src);
  const compactCard = !hero && (compactPortrait || [
    "/journal-pexels/sell-single-gold-earring.webp",
    "/journal-pexels/cash-for-gold-near-me-call-before-visit.webp",
  ].includes(src));
  const { props } = getImageProps({
    src,
    alt,
    sizes: compactPortrait ? "min(100vw, 384px)" : sizes,
    quality: compactCard ? 65 : 75,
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
  return <>
    {/* The same responsive source fills the decorative backdrop behind the intact photo. */}
    {(hero || preserve) && <img {...props} src={imageSrc} srcSet={imageSrcSet} alt="" aria-hidden="true" fetchPriority={undefined} data-blog-image-backdrop="" />}
    <img {...props} src={imageSrc} alt={hero ? imageDescriptions[src] ?? alt : alt} srcSet={imageSrcSet} data-blog-image-preserve={preserve ? "" : undefined} style={framing?.position ? { ...props.style, objectPosition: framing.position } : props.style} />
  </>;
}
