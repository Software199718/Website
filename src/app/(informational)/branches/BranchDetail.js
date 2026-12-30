"use client";
import { branchImageAlt } from "@/lib/branch-image-alt.mjs";

import Image from "next/image";
import Link from "next/link";
import { branchDirections } from "@/lib/branch-links.mjs";
import BranchEnquiry from "./BranchEnquiry";
import BranchMap from "./BranchMap";
import styles from "./branch-detail.module.css";

const tNagarPath = "/branches/tamil-nadu/chennai/t-nagar";

const localJournalSlugs = {
  bommanahalli: "sell-gold-near-bommanahalli",
  jayanagar: "sell-gold-near-jayanagar-8th-block",
  kengeri: "sell-gold-near-kengeri-ring-road",
  malleswaram: "sell-gold-near-malleswaram-cet-cell",
  "t-dasarahalli": "sell-gold-near-t-dasarahalli-tumkur-road",
  vijayanagar: "sell-gold-near-vijayanagar-attiguppe",
  "t-nagar": "sell-gold-near-duraisamy-road-t-nagar",
  hosur: "sell-gold-near-taluk-office-road-hosur",
};

function Icon({ type }) {
  const paths = {
    pin: <><path d="M12 22s7-6 7-13a7 7 0 0 0-14 0c0 7 7 13 7 13Z" /><circle cx="12" cy="9" r="2" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></>,
    shield: <><path d="m12 2 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5Z" /><path d="m8 12 3 3 5-6" /></>,
    gold: <><path d="m3 18 3-11h12l3 11Z" /><path d="M6 7h12M8 11h8M2 21h20" /></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m7 12 3 3 7-7" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}

const services = [
  ["01", "Gold jewellery", "Chains, bangles, rings and more. Understand the purity, weight and value of your jewellery before deciding to sell.", "/buy-gold-jewellery.webp", "/services/sell-gold"],
  ["02", "Doorstep valuation", "Prefer an evaluation at home? Ask our team about doorstep availability in your area.", "/service-sell-gold.webp", "/services/doorstep-valuation"],
  ["03", "Pledged gold assistance", "Discuss options for your pledged gold and understand the process before taking the next step.", "/service-pledged-gold.webp", "/services/release-pledged-gold"],
];

const bengaluruSellingGuide = ["/services/sell-gold", "See what to bring when selling gold"];

const localGuides = new Map([
  [tNagarPath, [
    ["/gold-rate", "Check current gold rates"],
    ["/documents", "Check which documents to bring"],
  ]],
  ["/branches/karnataka/bengaluru/head-office", [
    ["/gold-rate", "Check the current 22K gold rate"],
    bengaluruSellingGuide,
  ]],
]);

export default function BranchDetail({ branch, path }) {
  const guides = localGuides.get(path) ?? (path.startsWith("/branches/karnataka/bengaluru/") ? [bengaluruSellingGuide] : []);
  const isTNagar = path === tNagarPath;
  const directions = branchDirections(branch);

  return <article className={styles.page}>
    <section className={styles.hero} aria-labelledby="branch-title">
      <div className={styles.shell}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/branches">Branches</Link><span>/</span><span>{branch.state}</span><span>/</span><span>{branch.city}</span><span>/</span><span aria-current="page">{branch.name}</span></nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>YOUR NEIGHBOURHOOD GOLD BUYERS · {branch.area}</span>
            <h1 id="branch-title">{branch.slug === "head-office" ? "Aryan Gold Buyers Head Office" : isTNagar ? "Aryan Gold Buyers" : "Gold Buyers"}<br /><em>{isTNagar ? "in T. Nagar, Chennai" : branch.slug === "adyar" ? "in Adyar, Chennai" : `in ${branch.area}`}</em></h1>
            <p>A clear valuation. A confident decision. Visit Aryan Gold Buyers in {branch.city} for a personal evaluation, with every step explained in front of you.</p>
            <div className={styles.heroBenefits}><span><Icon type="shield" /> Non-destructive testing</span><span><Icon type="check" /> No obligation to sell</span></div>
            <div className={styles.heroLocation}><Icon type="pin" /><span><strong>{branch.name}</strong><small>{branch.city}, {branch.state} · {branch.pincode}</small></span></div>
            <div className={styles.mobileContact}>
              <a className={styles.outlineButton} href="tel:+919117125555">Call us</a>
              <a className={styles.outlineButton} href="https://api.whatsapp.com/send?phone=919117125555" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a className={styles.outlineButton} href={directions} target="_blank" rel="noopener noreferrer">Directions</a>
            </div>
            <div className={styles.heroImage}>
              <Image src={branch.image ? `/api/branch-images/${encodeURIComponent(branch.image)}` : "/branches-storefront.webp"} alt={branchImageAlt(branch)} fill sizes="(max-width: 800px) 92vw, 55vw" priority />
            </div>
          </div>
          <BranchEnquiry branch={{ name: branch.name, area: branch.area, city: branch.city, branchId: branch.branchId }} />
        </div>
      </div>
    </section>

    <div className={styles.trustStrip}><div className={styles.shell}>
      {[["Free valuation", "Know what your gold is worth"], ["Clear process", "Purity, weight and rate explained"], ["Quick payment", "After verification and formalities"], ["Personal service", `Your local ${branch.city} team`]].map(([title, text]) => <div key={title}><strong>{title}</strong><span>{text}</span></div>)}
    </div></div>

    <section className={`${styles.section} ${styles.whiteSection}`} id="branch-map" aria-labelledby="visit-title">
      <div className={`${styles.shell} ${styles.visitGrid}`}>
        <BranchMap branch={branch} />
        <div className={styles.visitCopy}><span className={styles.eyebrow}>COME SAY HELLO</span><h2 id="visit-title">Aryan Gold Buyers<br />in {branch.area}</h2><p>{branch.address}<br />{branch.city}, {branch.state} — {branch.pincode}</p>
          <ul><li><Icon type="pin" /><span>Branch ID: <strong>{branch.branchId}</strong></span></li><li><Icon type="clock" /><span>{branch.timings}</span></li></ul>
          {isTNagar && <>
            <h3>Before you visit the T. Nagar branch</h3>
            <p>Enter a weight in grams or pavan in the <Link className={styles.textLink} href="/gold-rate-calculation">gold value calculator</Link> for an estimate before your visit.</p>
            <p>Bring the items you want valued and any purchase bill you have. If the bill is missing or the jewellery is still pledged, <a className={styles.textLink} href="tel:+919117125555">call Aryan Gold Buyers</a> before travelling to confirm the next step.</p>
          </>}

          {branch.slug === "head-office" && <>
            <h3>Visiting the Aryan Gold Buyers head office in Jalahalli</h3>
            <p>Use the Jalahalli head-office address and directions on this page. Aryan also has a T. Dasarahalli branch, so check which address your appointment confirmation lists before travelling. The hours shown above apply to the head office. If you are coming near closing time, call first to check when to arrive for a valuation.</p>
            <p>Tell the team whether you are bringing jewellery for a sale or asking about gold still held by a lender. For lender-held gold, have the lender’s name and latest closure quote on hand. For jewellery you already have, bring the pieces and any purchase records you can find.</p>
          </>}
          {isTNagar && <>
            <h3>Planning a visit to Aryan Gold Buyers in Chennai</h3>
            <p>Set your destination to the T. Nagar branch on Duraisamy Road. The branch is on the second floor. If you need help finding the entrance or checking access to the second floor, call before you leave. If a receipt shows weight in sovereigns, keep it handy so the evaluator can compare the recorded weight with the pieces you bring.</p>
            <p>Compare the published rate for the stated purity before your visit, then ask the evaluator to show the weight and purity used for your quote. If you bring a set and only want to sell certain pieces, point those out before the valuation so you can review their offers individually.</p>
          </>}

          {localJournalSlugs[branch.slug] && <p><Link className={styles.textLink} href={`/blogs/${localJournalSlugs[branch.slug]}`}>Read the local visit guide →</Link></p>}
          <div className={styles.heroButtons}><a className={styles.tealButton} href={directions} target="_blank" rel="noopener noreferrer">Get directions ↗</a><Link className={styles.textLink} href="/branches">Explore all branches →</Link></div>
          {guides.length > 0 && <nav className={styles.heroButtons} aria-label="Plan your gold valuation visit">
            {guides.map(([href, label]) => <Link key={href} className={styles.textLink} href={href}>{label}</Link>)}
            <Link className={styles.textLink} href="/documents">Check what documents to bring</Link>
            <a className={styles.textLink} href="#branch-enquiry">Request a branch valuation</a>
          </nav>}
        </div>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="branch-services-title"><div className={styles.shell}>
      <div className={styles.sectionHeading}><span className={styles.eyebrow}>GOLD SERVICES</span><h2 id="branch-services-title">Sell old gold in {branch.area}</h2><p>Bring the jewellery you want to sell for an assessment of purity and net gold weight. If it is still held by a lender, ask the branch about eligible pledged-gold release assistance before travelling.</p></div>
      <div className={styles.servicesGrid}>{services.map(([number, title, description, src, href]) => <Link href={href} className={styles.serviceCard} key={number}>
        <div className={styles.serviceImage}><Image src={src} alt={title} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 25vw" /></div>
        <div className={styles.serviceCopy}><span>{number} /</span><h3>{title}</h3><p>{description}</p><strong>Explore service <span aria-hidden="true">↗</span></strong></div>
      </Link>)}</div>
    </div></section>

    <section className={`${styles.section} ${styles.tealSection}`} aria-labelledby="process-title"><div className={`${styles.shell} ${styles.splitSection}`}>
      <div className={styles.sectionHeading}><span className={styles.eyebrow}>THE ARYAN GOLD WAY</span><h2 id="process-title">Your trust matters.<br />At every step.</h2><p>See the process, understand your offer, and make the decision that feels right for you.</p><a className={styles.goldButton} href="#branch-enquiry">Talk to our team →</a></div>
      <div className={styles.processGrid}>{[["01", "A warm welcome", "Tell us about your gold and what you need. We’ll explain how the valuation works."], ["02", "An open evaluation", "Your gold is checked in front of you, with purity and weight clearly explained."], ["03", "A clear offer", "Understand the rate and valuation before you choose whether to go ahead."], ["04", "A considered decision", "Complete verification and payment formalities only when you accept the offer."]].map(([number, title, text]) => <div key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
    </div></section>

  </article>;
}
