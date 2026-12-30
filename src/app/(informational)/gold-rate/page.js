import VisitGuidance from "../../VisitGuidance";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import GoldRatePage from "../../GoldRatePage";
import { getPublishedRates } from "@/lib/published-rates";

export const dynamic = "force-dynamic";
const defaultMetadata = { title: "Gold Rate | Aryan Gold Buyers" };

export async function generateMetadata() {
  return getPageSeoMetadata("/gold-rate", defaultMetadata);
}
export default async function Page() {
  const initialPublication = await getPublishedRates();
  return <><GoldRatePage initialPublication={initialPublication} /><VisitGuidance topic="rate" /></>;
}
