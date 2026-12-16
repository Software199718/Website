"use client";

import { getImageProps } from "next/image";
import { preload } from "react-dom";

const cardWidths = new Set([256, 384, 640, 828, 1080, 1440, 1920]);
const heroWidths = new Set([384, 640, 828, 1080, 1440, 1920, 2560]);

export default function BlogImage({ src, alt, sizes, hero = false }) {
  const widths = hero ? heroWidths : cardWidths;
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
    return widths.has(width);
  }).join(", ");
  const imageSrcSet = srcSet || props.srcSet;

  if (hero) {
    preload(props.src, { as: "image", imageSrcSet, imageSizes: sizes, fetchPriority: "high" });
  }

  // Next generates optimized URLs. Emit only the size candidates this layout uses.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={alt} srcSet={imageSrcSet} />;
}
