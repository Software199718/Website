import Link from "next/link";
import ServicePage from "../ServicePage";
import { SERVICE_PAGES } from "@/lib/service-pages.mjs";
import { getPageSeoMetadata } from "@/lib/seo-metadata";

export async function generateMetadata() {
  return getPageSeoMetadata("/services/doorstep-valuation", { title: "Doorstep Gold Valuation and Online Enquiry | Aryan Gold Buyers", description: SERVICE_PAGES["doorstep-valuation"].description });
}

export default function Page() { return <ServicePage service="doorstep-valuation"><section>
    <h2>What happens during a gold appraisal at home?</h2>
    <p>When the team confirms your appointment, ask who will visit and how you can verify the booking when they arrive. Set out the items you want assessed and keep any invoices or recorded weights handy. If you have several pieces, group them by item or known purity so you can follow the assessment.</p>
    <p>Ask the evaluator to show the purity reading and explain the weight used for each piece. For jewellery with stones, ask which parts were counted toward the estimate. For mixed sets, request a breakdown so you can decide whether to sell the whole set or only some pieces. Before handing over jewellery you choose to sell, confirm the final amount, payment method and what transaction record you will receive.</p>
    <h2>How to start a gold sale online</h2>
    <p>Enter your weight and known purity in the <Link href="/gold-rate-calculation">online gold resale calculator</Link> for an estimate. Then request a doorstep valuation and ask the team to confirm availability for your PIN code. The team confirms any purchase offer after weighing and testing the jewellery in person.</p>
    <p>See <Link href="/how-it-works">how gold is weighed, tested and valued</Link>.</p>
    <h2>How to prepare for a doorstep gold valuation</h2>
    <p>Share your area or PIN code when you request a visit. If you plan to sell, check which documents to have ready and ask our team about any missing paperwork when they confirm the visit.</p>
    <p>Still deciding where to have your jewellery assessed? <Link href="/blogs/sell-gold-from-home-or-visit-branch">Compare doorstep gold valuation with a branch visit</Link>.</p>
    <h2>What to confirm when booking</h2>
    <p>Wait for the team to confirm coverage and the appointment time. Tell them if your items include stones or mixed purities. During the visit, ask to see the tested purity and the weight used for the offer. If you decide to sell, confirm the documents and payment method before proceeding. A visit request does not commit you to a sale.</p>
    <p>You can <Link href="/gold-rate-calculation">estimate the value by weight and purity</Link> before the visit and <Link href="/how-it-works">read how gold is tested and valued</Link>.</p>
    <p><Link href="/documents#physical-gold">Check the gold-selling documents</Link> or <Link href="/branch-locator">find a branch for an in-person valuation</Link>.</p>
  </section></ServicePage>; }
