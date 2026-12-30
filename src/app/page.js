import ExperienceSection from "./ExperienceSection";
import PaymentSection from "./PaymentSection";
import StorySection from "./StorySection";
import SiteFooter from "./SiteFooter";
import { getPublicBranches } from "@/lib/public-branches";
import { getPublishedRates } from "@/lib/published-rates";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import GoldHomepage from "./GoldHomepage";
import "./home.css";
import "./home-sections.css";
import "./booking-refresh.css";
import "./banner-form.css";
import { Manrope, Playfair_Display } from "next/font/google";
import { cache } from "react";
import Script from "next/script";
import { canonicalUrl } from "@/lib/seo-indexing.mjs";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-aryan-body",
  display: "swap",
});

const displayFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-aryan-display",
  display: "swap",
});

const defaultMetadata = {
  alternates: { types: { "application/rss+xml": "https://aryangoldbuyers.com/feed.xml" } },
  title: "Aryan Gold | Sell Gold for Instant Cash",
  description: "Aryan Gold — cash for gold, pledged gold release and doorstep valuation services.",
};

const getHomeMetadata = cache(() => getPageSeoMetadata("/", defaultMetadata));

export async function generateMetadata() {
  const metadata = await getHomeMetadata();
  if (metadata.alternates.canonical !== canonicalUrl("/")) return metadata;
  // Next.js serializes a root canonical without its slash. Emit it in Home instead.
  const alternates = { ...metadata.alternates };
  delete alternates.canonical;
  return { ...metadata, alternates };
}

export const dynamic = "force-dynamic";
export default async function Home() {
  const [branches, publication, metadata] = await Promise.all([
    getPublicBranches(),
    getPublishedRates(),
    getHomeMetadata(),
  ]);
  return (
    <>
      {metadata.alternates.canonical === canonicalUrl("/") && (
        <link rel="canonical" href={canonicalUrl("/")} />
      )}
      {/* Meta Pixel Code */}
      <Script id="meta-pixel" strategy="lazyOnload">
        {`window.setTimeout(() => {
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2194327534459621');
fbq('trackSingle', '2194327534459621', 'PageView');
}, 1800);`}
      </Script>
      <noscript>
        {/* Keep the tracking request unoptimized and on Meta's domain. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=2194327534459621&ev=PageView&noscript=1"
          alt=""
        />
      </noscript>
      <div className={`${bodyFont.variable} ${displayFont.variable}`}>
        <GoldHomepage
          initialBranches={branches}
          initialPublication={publication}
          experience={<ExperienceSection />}
          payment={<PaymentSection />}
          story={<StorySection />}
          footer={<SiteFooter homePage />}
        />
      </div>
    </>
  );
}
