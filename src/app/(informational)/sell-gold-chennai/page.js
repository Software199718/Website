import CityGoldPage, { cityMetadata } from "@/app/(informational)/CityGoldPage";
export const dynamic = "force-dynamic";
export function generateMetadata() { return cityMetadata("chennai", false); }
export default function Page() { return <CityGoldPage cityKey="chennai" ratePage={false} />; }
