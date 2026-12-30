import Link from "next/link";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import DocumentIcon from "./DocumentIcon";
import styles from "./page.module.css";

const requirements = [
  {
    id: "physical-gold", title: "Physical gold", icon: "gold",
    description: "Bring the following when selling your gold ornaments.",
    items: [
      { label: "PAN card", icon: "pan" },
      { label: "Aadhaar card", icon: "aadhaar" },
      { label: "Gold ornaments", icon: "ornaments" },
    ],
    service: "/services/sell-gold", serviceLabel: "About selling physical gold",
  },
  {
    id: "release-pledged-gold", title: "Documents required to release pledged gold", icon: "document",
    description: "For pledged gold release assistance, bring your pledge slip, cheque leaf, bank passbook, PAN card and Aadhaar card. Check with your bank or NBFC for any additional gold loan closure documents.",
    items: [
      { label: "Pledge slip", icon: "pledge" },
      { label: "Cheque leaf", icon: "cheque" },
      { label: "Bank passbook", icon: "passbook" },
      { label: "PAN card", icon: "pan" },
      { label: "Aadhaar card", icon: "aadhaar" },
    ],
    service: "/services/release-pledged-gold", serviceLabel: "About releasing pledged gold",
  },
];

export async function generateMetadata() {
  return getPageSeoMetadata("/documents", {
    title: "Documents Required to Sell Gold | Aryan Gold Buyers",
    description: "Check what to bring to sell physical gold or release pledged gold: PAN card, Aadhaar card, gold ornaments, pledge slip, cheque leaf and bank passbook.",
  });
}

export default function DocumentsPage() {
  return <div className={styles.page}>
    <section className={styles.hero} aria-labelledby="documents-title">
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Documents</span></nav>
        <p className={styles.eyebrow}>BEFORE YOUR VISIT</p>
        <h1 id="documents-title">Documents required<br />to sell gold</h1>
        <p className={styles.intro}>To sell old gold at Aryan Gold Buyers, bring your PAN card, Aadhaar card and the gold you want to sell. For pledged-gold assistance, bring your pledge slip, cheque leaf, bank passbook, PAN card and Aadhaar card.</p>
      </div>
    </section>

    <div className={`container ${styles.content}`}>
      <div className={styles.groups}>
        {requirements.map(({ id, title, icon, description, items, service, serviceLabel }) => <section className={styles.group} key={id} id={id} aria-labelledby={`${id}-title`}>
          <div className={styles.groupHeader}>
            <div><span className={styles.count}>{items.length} required {icon === "gold" ? "items" : "documents"}</span><h2 id={`${id}-title`}>{title}</h2><p className={styles.description}>{description}</p></div>
            <Link className={styles.serviceLink} href={service}>{serviceLabel}<span aria-hidden="true">→</span></Link>
          </div>
          <ul className={styles.documentGrid}>{items.map(({ label, icon }) => <li className={styles.documentCard} key={icon}><span className={styles.documentIcon}><DocumentIcon type={icon} /></span><h3>{label}</h3></li>)}</ul>
        </section>)}
      </div>

      <section className={styles.group} aria-labelledby="missing-bill-title">
        <h2 id="missing-bill-title">Can I sell gold without the original purchase bill?</h2>
        <p className={styles.description}>Call <a href="tel:+919117125555">+91 9117 125 555</a> before visiting. Tell us what you want to sell and whether you have any records for it. Our team can confirm what to bring and whether we can assess your gold without the original bill.</p>
        <p>Keep available jewellery receipts, repair records or other ownership documents for the items you want assessed. If some pieces have bills and others do not, group them separately so the team can review the records against each item. Read our <Link href="/blogs/old-gold-missing-invoice-visit-checklist">missing invoice valuation guide</Link> and <Link href="/blogs/sell-gold-without-hallmark">guide to selling gold without a hallmark</Link>.</p>
      </section>

      <section className={styles.group} aria-labelledby="document-preparation-title">
        <h2 id="document-preparation-title">How to prepare your documents for a gold valuation</h2>
        <p>For the physical gold you intend to sell, keep your PAN card, Aadhaar card and the jewellery together. Check that the records relate to the person who owns the gold. If jewellery was purchased as a set but you only want one part assessed, bring any available bill and explain which part you are considering selling. A purchase record can help the evaluator identify the item, although the actual weight and purity still need to be assessed.</p>
        <h3>What if the gold belongs to a family member?</h3>
        <p>Before arranging a visit, explain who owns the jewellery and who will attend the valuation. Ask the branch what documents or authorisation it needs for those circumstances. Where items belong to more than one family member, make a list showing each item and its owner. This helps the team discuss the appropriate verification process. Do not assume that holding another person’s jewellery means you have authority to sell it.</p>
        <h3>What should I bring for loan closure or release?</h3>
        <p>Keep the pledge slip and current lender details together with the cheque leaf, bank passbook, PAN card and Aadhaar card listed above. Ask the lender for a current closure figure and confirm how the jewellery can be released. The loan amount shown on an older statement may differ from the amount required to close the loan on a particular date. Ask which lender records are required for your circumstances.</p>
        <p>Before travelling, check the branch directions and opening hours through our <Link href="/branches#branch-map">branch locator</Link>. If your visit depends on collecting pledged jewellery, confirm the release timing first. For a valuation, the <Link href="/gold-rate-calculation">gold calculator</Link> can help you prepare an indicative figure using your known weight and purity. The branch will explain the actual assessment when you arrive.</p>
      </section>

      <section className={styles.help} aria-labelledby="visit-title">
        <div><h2 id="visit-title">Ready for your visit?</h2><p>Find your nearest branch or speak with our team.</p></div>
        <div className={styles.actions}><Link className={styles.primary} href="/branches">Find a branch <span aria-hidden="true">→</span></Link><Link href="/contact-us">Contact our team</Link></div>
      </section>
    </div>
  </div>;
}
