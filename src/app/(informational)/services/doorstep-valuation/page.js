import Link from "next/link";
import ServicePage from "../ServicePage";
import { SERVICE_PAGES } from "@/lib/service-pages.mjs";
import { getPageSeoMetadata } from "@/lib/seo-metadata";

export async function generateMetadata() {
  return getPageSeoMetadata("/services/doorstep-valuation", { title: SERVICE_PAGES["doorstep-valuation"].title + " | Aryan Gold Buyers", description: SERVICE_PAGES["doorstep-valuation"].description });
}

export default function Page() { return <ServicePage service="doorstep-valuation"><section>
    <h2>How to prepare for a doorstep gold valuation</h2>
    <p>Share your area or PIN code when you request a visit. If you plan to sell, check which documents to have ready and ask our team about any missing paperwork when they confirm the visit.</p>
    <p><Link href="/documents#physical-gold">Check the gold-selling documents</Link> or <Link href="/branch-locator">find a branch for an in-person valuation</Link>.</p>
  </section></ServicePage>; }
