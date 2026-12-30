import { branchImageAlt } from "@/lib/branch-image-alt.mjs";
import { completeSocialMetadata } from "@/lib/social-metadata.mjs";
import Link from "next/link";
import { branchVisitContent } from "@/lib/branch-visit-content.mjs";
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
  return { ...branch, address: branch.address
    .replace("45th Crosss", "45th Cross")
    .replace("Opposit Vasanth", "Opposite Vasanth")
    .replace("No 31/16 .2 floor durai Swamy road", "No. 31/16, 2nd Floor, Duraisamy Road") };
}

export async function generateMetadata({ params }) {
  const branch = await resolveBranch(params);
  const isTNagar = branchPath(branch) === tNagarPath;
  const title = branch.slug === "adyar" ? "Gold Buyers in Adyar, Chennai | Aryan Gold Buyers" : isTNagar ? "Gold Buyers in T. Nagar, Chennai | Aryan Gold Buyers" : `Gold Buyers in ${branch.area}, ${branch.city} | Aryan Gold Buyers`;
  const description = branch.slug === "adyar" ? "Visit Aryan Gold Buyers on L B Road in Adyar, Chennai. Check opening hours, directions and what to bring for a gold valuation." : isTNagar
    ? "Visit Aryan Gold Buyers on Duraisamy Road in T. Nagar, Chennai. Find branch directions, opening hours and what to bring for an old gold valuation."
    : `Visit Aryan Gold Buyers in ${branch.area}, ${branch.city} for an old gold valuation. Check the branch address, opening hours and directions before visiting.`;
  const image = branch.image
    ? `/api/branch-images/${encodeURIComponent(branch.image)}`
    : "/branches-storefront.webp";
  return completeSocialMetadata({
    title, description,
    keywords: [`gold buyers in ${branch.area}`, `sell gold in ${branch.city}`, "free gold valuation", "Aryan Gold Buyers"],
    alternates: { canonical: branchPath(branch) },
    openGraph: {
      title, description, type: "website",
      images: [{ url: image, alt: branchImageAlt(branch) }],
    },
  });
}

export default async function BranchDetailPage({ params }) {
  const branch = await resolveBranch(params);
  const path = branchPath(branch);
  const cityKey = ["bangalore", "bengaluru"].includes(branch.city.toLowerCase()) ? "bengaluru" : branch.city.toLowerCase();
  const { name, area, city, state, pincode, address, timings, branchId, slug, image, latitude, longitude } = branch;
  const visitContent = branchVisitContent[slug];
  const publicDetails = { name, area, city, state, pincode, address, timings, branchId, slug, image, latitude, longitude };

  return <>
    <BusinessSchema branch={{ ...branch, path: path }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{ "@type":"ListItem",position:1,name:"Home",item:SITE_URL},{"@type":"ListItem",position:2,name:"Branches",item:SITE_URL+"/branches"},{"@type":"ListItem",position:3,name:branch.name,item:SITE_URL+path}]})}} />
    <BranchDetail branch={publicDetails} path={path} />
    <section className="section" aria-labelledby="branch-valuation-visit">
      <div className="container">
        <h2 id="branch-valuation-visit">Before your {branch.area} valuation</h2>
        <p>Use the directions and opening hours on this page to plan your visit to {branch.area}, {branch.city}. Bring the items you want assessed and check the <Link href="/documents">document list</Link> before travelling. If the gold is still with a lender, call about <Link href="/services/release-pledged-gold">pledged-gold assistance</Link> first and have the lender’s latest payoff amount ready.</p>
        {["bengaluru", "chennai", "hosur"].includes(cityKey) && <p><Link href={"/sell-gold-" + cityKey}>Compare gold buying locations in {branch.city}</Link> · <Link href={"/gold-rate/" + cityKey}>Check published gold rates in {branch.city}</Link> · <Link href="/blogs/gold-buyers-open-on-sunday-check-before-visit">Planning a weekend visit?</Link></p>}
        {visitContent && <><h3>{visitContent[0]}</h3><p>{visitContent[1]} <Link href={"/blogs/" + visitContent[2]}>Read our local gold-selling guide.</Link></p></>}
        <p>If you bring more than one item, ask for the tested purity, measured gold weight and rate used for each piece. Point out detachable parts and stones so the evaluator can explain how they affect the offer. Check the <Link href="/gold-rate">published rates</Link> before the visit if you want a starting point for comparing quotes.</p>
      </div>
    </section>
  </>;
}
