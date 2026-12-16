import VisitGuidance from "../../VisitGuidance";
import { getPublicBranches } from "@/lib/public-branches";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import Locator from "./Locator";
export const dynamic = "force-dynamic";
export async function generateMetadata() {
  return getPageSeoMetadata("/branch-locator", {
    title: "Find a Gold Buyer Near You | Aryan Gold Buyers",
    description: "Find an Aryan Gold Buyers branch by city, area or PIN code. Check branch opening hours and get directions for a gold valuation.",
  });
}

export default async function Page() {
  return <><Locator branches={await getPublicBranches()} /><VisitGuidance topic="locator" /></>;
}
