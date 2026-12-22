import Link from "next/link";
import PledgedGoldChecklist from "../../PledgedGoldChecklist";
import ServicePage from "../ServicePage";
import { getPageSeoMetadata } from "@/lib/seo-metadata";

export async function generateMetadata() {
  return getPageSeoMetadata("/services/release-pledged-gold", { title: "Release Pledged Gold | Gold Loan Closure Help | Aryan", description: "Need help releasing gold pledged with a bank or NBFC in Bengaluru? Ask Aryan Gold Buyers about gold loan closure, required documents and eligibility." });
}

export default function Page() {
  return <ServicePage service="release-pledged-gold">
    <section>
      <h2>What to have ready when you ask about releasing pledged gold</h2>
      <p>Tell the team which bank or NBFC has your jewellery and which branch holds the pledge. Have your loan reference or pledge receipt available when you speak with us. Ask the lender for the amount needed to close the loan on your planned date, how long that amount is valid, and whether the borrower must attend in person to collect the jewellery.</p>
      <p>If your loan has been renewed, check that you are using the latest receipt or loan reference. If the lender has sent a notice or set a deadline, confirm that date directly with the lender before arranging a valuation. Bring any lender instructions and the applicable <Link href="/documents#release-pledged-gold">pledged-gold documents</Link> so the team can discuss eligibility with you.</p>
      <p>The amount needed to close a loan and a later offer for the jewellery are separate figures. Ask the lender for the first figure and request a valuation once the jewellery can be weighed and tested for the second.</p>
    </section>
    <p>Read the <Link href="/blogs/how-to-release-pledged-gold">pledged-gold collection guide</Link> and use the <Link href="/blogs/pledged-gold-lender-closure-quote-checklist">lender closure quote checklist</Link> to prepare your questions.</p>
    <p>See our <Link href="/blogs/pledged-gold-release-chennai-t-nagar">Chennai pledged gold release guide</Link> and <Link href="/blogs/gold-loan-takeover-vs-pledged-gold-release">gold loan takeover versus release guide</Link>.</p>
    <PledgedGoldChecklist />
    <section>
      <h2>Planning to sell pledged gold in Bangalore?</h2>
      <p>Start by asking the bank or NBFC what it takes to close the loan and collect your jewellery. Contact Aryan Gold Buyers to discuss eligibility for release assistance and what a later valuation would involve. The lender controls the settlement and release process.</p>
      <p>Use the <Link href="/branches?city=Bangalore">Bengaluru branch directory</Link> to plan a visit. Before visiting, ask your lender for the current payoff amount and what documents are needed to release the jewellery.</p>
    </section>
  </ServicePage>;
}
