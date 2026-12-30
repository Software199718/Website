"use client";

import Image from "next/image";
import HomeResponsiveImage from "../../HomeResponsiveImage";
import sellGoldSmall from "../../../../public/home-mobile/sell-gold-service-400.webp";
import sellGoldLarge from "../../../../public/home-mobile/sell-gold-service-720.webp";
import doorstepSmall from "../../../../public/home-mobile/doorstep-service-400.webp";
import doorstepLarge from "../../../../public/home-mobile/doorstep-service-720.webp";
import Link from "next/link";
import ServiceForm from "./ServiceForm";
import { SITE_URL, jsonLd } from "@/lib/site-seo.mjs";
import { SERVICE_PAGES } from "@/lib/service-pages.mjs";
import styles from "./service-page.module.css";

const mobileImages = {
  "sell-gold": [sellGoldSmall, sellGoldLarge],
  "doorstep-valuation": [doorstepSmall, doorstepLarge],
};

export default function ServicePage({ service, children }) {
  const details = SERVICE_PAGES[service];
  const sources = mobileImages[service];
  const image = {src: details.image, alt: details.alt, fill: true, sizes: "(max-width: 800px) calc(100vw - 42px), 55vw", quality: 65, loading: "eager", fetchPriority: "high"};
  return <section className={styles.section}>
    <div className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"Service",name:details.title,description:details.description,url:SITE_URL+"/services/"+service,provider:{"@id":SITE_URL+"#organization"},areaServed:["Bengaluru","Chennai","Hosur"]})}} />
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{details.title}</span></nav>
      <div className={styles.grid}>
        <article className={styles.content}>
          <div className={styles.image}>{sources ? <HomeResponsiveImage {...image} mobileImages={sources} /> : <Image {...image} alt={details.alt} />}</div>
          <div className={styles.copy}><p className={styles.eyebrow}>ARYAN GOLD BUYERS</p><h1>{details.title}</h1><p>{details.description}</p><ul>{details.points.map((point) => <li key={point}>{point}</li>)}</ul>{children}</div>
        </article>
        <ServiceForm service={service} />
      </div>
    </div>
  </section>;
}
