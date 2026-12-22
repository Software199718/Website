import CityGoldPage, { cityMetadata } from "@/app/(informational)/CityGoldPage";
export const dynamic = "force-dynamic";
export function generateMetadata() { return cityMetadata("chennai", true); }
export default function Page() { return <CityGoldPage cityKey="chennai" ratePage={true} />; }
