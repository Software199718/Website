import VisitGuidance from "../../VisitGuidance";
import { getPublicBranches } from "@/lib/public-branches";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import Locator from "../branch-locator/Locator";
import BranchLocations from "../../BranchLocations";
const defaultMetadata = { title: "Branches | Aryan Gold Buyers" };

export async function generateMetadata() {
  return getPageSeoMetadata("/branches", defaultMetadata);
}
export const dynamic = "force-dynamic";
export default async function Page({ searchParams }) {
  const { city } = await searchParams;
  const branches = await getPublicBranches();
  return <>
    <Locator branches={branches} />
    <BranchLocations standalone embedded initialBranches={branches} initialCity={["Bangalore", "Chennai", "Hosur"].includes(city) ? city : undefined} />
    <VisitGuidance topic="branches" />
  </>;
}
