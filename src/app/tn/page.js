import GoogleLeadsPage from "../googleleads/page";
import { getPageSeoMetadata } from "@/lib/seo-metadata";

export async function generateMetadata() {
  return getPageSeoMetadata("/tn", {
    title: "Sell Gold for Instant Cash | Aryan Gold Buyers",
    description: "Get a free, transparent gold valuation and quick payment from Aryan Gold Buyers. Share your details for a callback from our gold expert.",
  });
}

export default function TnPage() {
  return <GoogleLeadsPage />;
}
