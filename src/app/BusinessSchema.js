import { branchMapLink } from "@/lib/branch-links.mjs";
import { SITE_URL, SOCIAL_PROFILES, jsonLd } from "@/lib/site-seo.mjs";
export default function BusinessSchema({ branch }) {
 const url = branch ? new URL(branch.path,SITE_URL).href : SITE_URL;
 const openingHoursSpecification = branch?.timings === "Monday–Saturday, 9:30 AM–6:00 PM; closed Sunday" ? {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens: "09:30",
  closes: "18:00",
 } : undefined;
 const data = branch ? {"@context":"https://schema.org","@type":"LocalBusiness","@id":url+"#branch",name:branch.name,url,hasMap:branchMapLink(branch),...(branch.latitude != null && branch.longitude != null && Number.isFinite(Number(branch.latitude)) && Number.isFinite(Number(branch.longitude)) ? {geo:{"@type":"GeoCoordinates",latitude:Number(branch.latitude),longitude:Number(branch.longitude)}} : {}),openingHoursSpecification,parentOrganization:{"@id":SITE_URL+"#organization"},address:{"@type":"PostalAddress",streetAddress:branch.address,addressLocality:branch.city,addressRegion:branch.state,postalCode:branch.pincode,addressCountry:"IN"},telephone:branch.phone || "+919117125555",} : {"@context":"https://schema.org","@type":"Organization","@id":SITE_URL+"#organization",name:"Aryan Gold Buyers",url:SITE_URL,telephone:"+919117125555",logo:SITE_URL+"/aryan-mark.webp",sameAs:SOCIAL_PROFILES.map(({ url }) => url)};
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(data)}} />;
}
