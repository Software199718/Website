import CityGoldPage, { cityMetadata } from "@/app/(informational)/CityGoldPage";
export const dynamic = "force-dynamic";
export function generateMetadata() { return cityMetadata("bengaluru", true); }
export default function Page() { return <CityGoldPage cityKey="bengaluru" ratePage={true} />; }
