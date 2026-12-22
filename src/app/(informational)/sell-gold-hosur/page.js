import CityGoldPage, { cityMetadata } from "@/app/(informational)/CityGoldPage";
export const dynamic = "force-dynamic";
export function generateMetadata() { return cityMetadata("hosur", false); }
export default function Page() { return <CityGoldPage cityKey="hosur" ratePage={false} />; }
