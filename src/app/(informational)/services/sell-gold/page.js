import Link from "next/link";
import ServicePage from "../ServicePage";
import { SERVICE_PAGES } from "@/lib/service-pages.mjs";
import { getPageSeoMetadata } from "@/lib/seo-metadata";

export async function generateMetadata() {
  return getPageSeoMetadata("/services/sell-gold", { title: "Sell Old Gold in Bengaluru | Aryan Gold Buyers", description: SERVICE_PAGES["sell-gold"].description });
}

export default function Page() { return <ServicePage service="sell-gold"><section>
    <h2>What to bring when selling old gold</h2>
    <p>Bring your PAN card, Aadhaar card and the gold you want to sell. If you no longer have the original purchase bill, call before visiting so we can confirm what to bring.</p>
    <h2>How your old gold is valued</h2>
    <p>Bring your jewellery to a branch so the team can check its weight and purity. The offer depends on the gold content and the applicable buying rate. Ask for a valuation breakdown and confirm the payment method before deciding whether to sell.</p>
    <p><Link href="/documents#physical-gold">See the documents required to sell gold</Link> or <Link href="/branch-locator">find your nearest branch</Link>.</p>
    <p>Prefer an evaluation at home? <Link href="/services/doorstep-valuation">Check doorstep valuation availability</Link> or <Link href="/gold-rate-calculation">estimate your gold value before visiting</Link>.</p>
  </section></ServicePage>; }
