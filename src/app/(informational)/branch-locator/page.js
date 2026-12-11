import VisitGuidance from "../../VisitGuidance";
import { getPublicBranches } from "@/lib/public-branches";
import Locator from "./Locator";
export const dynamic = "force-dynamic";
export const metadata = { title: "Branch Locator | Aryan Gold Buyers" };

export default async function Page() {
  return <><Locator branches={await getPublicBranches()} mapKey={process.env.BRANCH_GOOGLE_MAPS_BROWSER_KEY} /><VisitGuidance topic="locator" /></>;
}
