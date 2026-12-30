import Link from "next/link";
import ServicePage from "../ServicePage";
import { SERVICE_PAGES } from "@/lib/service-pages.mjs";
import { getPageSeoMetadata } from "@/lib/seo-metadata";

export async function generateMetadata() {
  return getPageSeoMetadata("/services/sell-gold", { title: "Sell Gold for Cash Near You | Aryan Gold Buyers", description: SERVICE_PAGES["sell-gold"].description });
}

export default function Page() { return <ServicePage service="sell-gold"><section>
    <h2>What to bring when you want to sell physical gold</h2>
    <p>Bring the actual pieces for testing, even if they are damaged or you only want to sell part of a set. A photograph, a hallmark or the weight on a bill can help you prepare an estimate. At the branch, the evaluator checks the pieces you brought and explains how their tested purity and usable gold weight affect the offer.</p>
    <p>If you have a mix of jewellery, coins or bars, keep separate purchase records with the corresponding items where available. Ask for the valuation of each piece you may sell. An itemised breakdown lets you compare offers on the same pieces and decide how much gold to sell without committing the entire lot.</p>
    <h2>Where to sell gold near you</h2>
    <p>Explore <Link href="/sell-gold-bengaluru">gold buyers in Bangalore</Link>, <Link href="/sell-gold-chennai">cash for gold in Chennai</Link> and <Link href="/sell-gold-hosur">gold buyers in Hosur</Link>. Check the nearest branch and its hours before visiting.</p>
    <p>Use the <Link href="/branches#branch-map">branch locator</Link> for directions or read the <Link href="/sell-gold-bengaluru">Bengaluru selling guide</Link> and check hours at the <Link href="/branches/tamil-nadu/chennai/t-nagar">T. Nagar branch in Chennai</Link>.</p>
    <h2>Can you sell old gold without the original bill?</h2>
    <p>Call the branch before visiting if you no longer have the purchase bill. The team can explain which identity and ownership documents it can review for your jewellery. Bring your PAN card, Aadhaar card and any records you still have.</p>
    <h2>How your old gold is valued</h2>
    <p>Bring your jewellery to a branch so the team can check its weight and purity. The offer depends on the gold content and the applicable buying rate. Ask for a valuation breakdown and confirm the payment method before deciding whether to sell.</p>
    <p><Link href="/documents#physical-gold">See the documents required to sell gold</Link> or <Link href="/branches#branch-map">find your nearest branch</Link>.</p>
    <h2>Looking to sell gold for cash near you?</h2>
    <p>Use the <Link href="/branches#branch-map">branch locator</Link> to find a nearby valuation. Ask the branch which payment methods are available, when you would receive payment, and whether any adjustments affect the amount you receive. Read the <Link href="/how-it-works">steps from testing to payment</Link> before accepting an offer.</p>
    <p>Planning to put the proceeds toward an expense? See examples of selling gold for <Link href="/blogs/sell-gold-to-fund-business-equipment">business equipment</Link>, <Link href="/blogs/sell-gold-to-cover-part-of-medical-expenses">medical expenses</Link>, <Link href="/blogs/sell-gold-for-education-fees">college admission fees</Link> or <Link href="/blogs/sell-gold-to-build-home-deposit">a home deposit</Link>.</p>
    <p>If you have another offer, use our <Link href="/blogs/compare-old-gold-buyers-with-itemised-quotes">gold buyer comparison guide</Link> to check the weight, purity and final amount side by side. For pale-coloured gold jewellery, see <Link href="/blogs/white-gold-ring-valuation-guide">how the white gold selling rate is estimated</Link>.</p>
    <p>Prefer an evaluation at home? <Link href="/services/doorstep-valuation">Check doorstep valuation availability</Link> or <Link href="/gold-rate-calculation">estimate your gold value in grams or pavan</Link>.</p>
  </section></ServicePage>; }
