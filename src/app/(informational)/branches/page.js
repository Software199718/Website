import { getPublicBranches } from "@/lib/public-branches";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import BranchLocations from "../../BranchLocations";
const defaultMetadata = { title: "Branches | Aryan Gold Buyers" };

export async function generateMetadata() {
  return getPageSeoMetadata("/branches", defaultMetadata);
}
export const dynamic = "force-dynamic";
export default async function Page({ searchParams }) {
  const { city } = await searchParams;
  return <BranchLocations standalone initialBranches={await getPublicBranches()} initialCity={city === "Chennai" ? "Chennai" : undefined} />;
}
