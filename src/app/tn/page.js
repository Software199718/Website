import GoogleLeadsPage from "../googleleads/page";
import { getPageSeoMetadata } from "@/lib/seo-metadata";

export async function generateMetadata() {
  return getPageSeoMetadata("/tn", {
    title: "Sell Gold or Release Pledged Gold in Chennai | Aryan Gold Buyers",
    description: "Get a free gold valuation in Chennai or ask for help releasing pledged gold. Request a callback from Aryan Gold Buyers.",
  });
}

export default function TnPage() {
  return <GoogleLeadsPage chennai />;
}
