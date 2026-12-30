import CityGoldPage, { cityMetadata } from "@/app/(informational)/CityGoldPage";
export const dynamic = "force-dynamic";
export function generateMetadata() { return cityMetadata("bengaluru", false); }
export default function Page() { return <CityGoldPage cityKey="bengaluru" ratePage={false} />; }
