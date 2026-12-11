import { getImageProps } from "next/image";

export default function HomeResponsiveImage({ mobileImages, ...image }) {
  const { props } = getImageProps(image);
  const mobileSrcSet = mobileImages.map(({ src, width }) => `${src} ${width}w`).join(", ");

  return (
    <picture>
      <source media="(max-width: 600px)" srcSet={mobileSrcSet} sizes={image.sizes} />
      <img {...props} alt={image.alt} />
    </picture>
  );
}
