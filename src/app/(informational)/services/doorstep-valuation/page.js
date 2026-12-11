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
    <h2>What to confirm when booking</h2>
    <p>Wait for the team to confirm coverage and the appointment time. Tell them if your items include stones or mixed purities. During the visit, ask to see the tested purity and the weight used for the offer. If you decide to sell, confirm the documents and payment method before proceeding. A visit request does not commit you to a sale.</p>
    <p>You can <Link href="/gold-rate-calculation">estimate the value by weight and purity</Link> before the visit and <Link href="/how-it-works">read how gold is tested and valued</Link>.</p>
    <p><Link href="/documents#physical-gold">Check the gold-selling documents</Link> or <Link href="/branch-locator">find a branch for an in-person valuation</Link>.</p>
  </section></ServicePage>; }
