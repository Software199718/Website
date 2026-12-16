import BusinessSchema from "@/app/BusinessSchema";
import { SITE_URL, jsonLd } from "@/lib/site-seo.mjs";
import { cache } from "react";
import { notFound } from "next/navigation";
import { getBranches } from "@/lib/admin-db";
import { branchPath, matchesBranchRoute } from "@/lib/branch-links.mjs";
import BranchDetail from "../../../BranchDetail";

const tNagarPath = "/branches/tamil-nadu/chennai/t-nagar";

export const dynamic = "force-dynamic";
const loadBranches = cache(() => getBranches(true));

async function resolveBranch(params) {
  const route = await params;
  const branches = await loadBranches();
  const branch = branches.find((item) => matchesBranchRoute(item, route));
  if (!branch) notFound();
  return branch;
}

export async function generateMetadata({ params }) {
  const branch = await resolveBranch(params);
  const isTNagar = branchPath(branch) === tNagarPath;
  const title = isTNagar ? "Gold Buyers in T. Nagar, Chennai | Aryan Gold Buyers" : `Gold Buyers in ${branch.area}, ${branch.city} | Aryan Gold Buyers`;
  const description = isTNagar
    ? "Visit Aryan Gold Buyers on Duraisamy Road in T. Nagar, Chennai. Find branch directions, opening hours and what to bring for an old gold valuation."
    : `Visit Aryan Gold Buyers in ${branch.area}, ${branch.city} for an old gold valuation. Check the branch address, opening hours and directions before visiting.`;
  return {
    title, description,
    keywords: [`gold buyers in ${branch.area}`, `sell gold in ${branch.city}`, "free gold valuation", "Aryan Gold Buyers"],
    alternates: { canonical: branchPath(branch) },
    openGraph: { title, description, type: "website" },
  };
}

export default async function BranchDetailPage({ params }) {
  const branch = await resolveBranch(params);
  const path = branchPath(branch);
  const { name, area, city, state, pincode, address, timings, branchId, slug, image, latitude, longitude } = branch;
  const publicDetails = { name, area, city, state, pincode, address, timings, branchId, slug, image, latitude, longitude };

  return <>
    <BusinessSchema branch={{ ...branch, path: path }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{ "@type":"ListItem",position:1,name:"Home",item:SITE_URL},{"@type":"ListItem",position:2,name:"Branches",item:SITE_URL+"/branches"},{"@type":"ListItem",position:3,name:branch.name,item:SITE_URL+path}]})}} />
    <BranchDetail branch={publicDetails} path={path} />
  </>;
}
