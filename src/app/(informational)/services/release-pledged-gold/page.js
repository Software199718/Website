import Link from "next/link";
import PledgedGoldChecklist from "../../PledgedGoldChecklist";
import ServicePage from "../ServicePage";
import { getPageSeoMetadata } from "@/lib/seo-metadata";

export async function generateMetadata() {
  return getPageSeoMetadata("/services/release-pledged-gold", { title: "Pledged Gold Release in Bengaluru | Aryan Gold Buyers", description: "Need help releasing gold pledged with a bank or NBFC in Bengaluru? Ask Aryan Gold Buyers about gold loan closure, required documents and eligibility." });
}

export default function Page() { return <ServicePage service="release-pledged-gold"><PledgedGoldChecklist /><p><Link href="/blogs/how-to-release-pledged-gold">Read the guide to releasing pledged gold from a lender</Link> for the questions to ask before arranging a valuation.</p></ServicePage>; }
