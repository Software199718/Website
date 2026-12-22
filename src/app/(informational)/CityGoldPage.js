import Link from "next/link";
import Image from "next/image";
import { BranchCard } from "@/app/BranchLocations";
import GoldCalculator from "@/app/GoldCalculator";
import ServiceForm from "./services/ServiceForm";
import branchStyles from "@/app/branches.module.css";
import styles from "./city-gold.module.css";
import { CITY_SEO } from "@/lib/city-seo.mjs";
import { getPublicBranches } from "@/lib/public-branches";
import { formatRateUpdatedAtIst } from "@/lib/rate-freshness.mjs";
import { getPublishedRates } from "@/lib/published-rates";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import { SITE_URL, jsonLd } from "@/lib/site-seo.mjs";

const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function cityMetadata(key, ratePage = false) {
  const city = CITY_SEO[key];
  const route = ratePage ? "/gold-rate/" + key : "/sell-gold-" + key;
  const title = ratePage
    ? `Gold Rate Today in ${city.searchName}: 22K & 24K | Aryan`
    : `Sell Gold in ${city.searchName} | Aryan Gold Buyers`;
  const description = ratePage
    ? `Check Aryan's published 22 carat and 24 carat gold buying reference rates per gram in ${city.name}. Calculate indicative old gold value and find your nearest branch.`
    : `Find gold buyers near you in ${city.name}. Check branch directions, old gold valuation, published rates, pledged gold assistance and eligibility for doorstep visits.`;
  return getPageSeoMetadata(route, { title, description });
}

export default async function CityGoldPage({ cityKey, ratePage = false }) {
  const city = CITY_SEO[cityKey];
  const [branches, publication] = await Promise.all([getPublicBranches(), getPublishedRates()]);
  const localBranches = branches.filter(branch => city.cityNames.includes(branch.city.toLowerCase()));
  const route = ratePage ? "/gold-rate/" + cityKey : "/sell-gold-" + cityKey;
  const heading = ratePage ? `Gold Rate Today in ${city.searchName}` : `Gold Buyers in ${city.name}`;
  const heroPhotos = {
    bengaluru: {
      sell: { src: "/old-gold-sale-payment.webp", alt: "Gold jewellery valuation and payment at Aryan Gold", width: 1500, height: 1200 },
      rate: { src: "/buy-gold-jewellery.webp", alt: "Traditional gold jewellery on emerald velvet", width: 1254, height: 1254 },
    },
    chennai: {
      sell: { src: "/gold-purchase-handover.webp", alt: "Gold jewellery being handed over for valuation", width: 1151, height: 820 },
      rate: { src: "/buy-gold-coins.webp", alt: "Gold coins on a dark background", width: 1254, height: 1254 },
    },
    hosur: {
      sell: { src: "/valuation-offer.webp", alt: "Aryan Gold jewellery valuation", width: 1254, height: 1254 },
      rate: { src: "/calculator-jewellery.webp", alt: "Gold jewellery for a value estimate", width: 1672, height: 941 },
    },
  };
  const heroPhoto = heroPhotos[cityKey][ratePage ? "rate" : "sell"];
  const visitGuides = {
    bengaluru: {
      rate: ["Comparing Bengaluru gold quotes", "If you are comparing estimates from Jayanagar and Jalahalli, record the date, eligible grams and tested karat for each offer. A 10-gram invoice weight may include a stone or clasp, so use the measured eligible weight for the estimate. For a set with mixed grades, calculate each piece at its matching rate. Check the rate timestamp again before arranging a second visit, especially if the first quote was prepared on another day.", "Our Bengaluru locations make it possible to choose a convenient neighbourhood for a valuation. If you are visiting from the north, compare Jalahalli and T. Dasarahalli directions. For south Bengaluru, check Jayanagar or Bommanahalli. Ask the evaluator to explain any change between the reference estimate and the amount offered for your specific pieces."],
      sell: ["Plan a gold valuation in Bengaluru", "Choose your branch according to where you are travelling from. If you have two pieces but may sell only one, ask for individual offers at your appointment. Bring identity documents and any available purchase or repair records. A chain with a detachable pendant can be assessed as separate items, helping you decide what to keep.", "If your jewellery is still with a bank or NBFC, contact the lender for a dated closure quote and collection instructions before arranging your visit. Call the branch to discuss what documents and eligibility checks apply. Jayanagar and Vijayanagar have Monday to Saturday hours of 9:30 AM to 6:00 PM and are closed on Sundays. Confirm the timing for other Bengaluru locations on their branch pages."],
    },
    chennai: {
      rate: ["Gold rate per gram and pavan in Chennai", "In Chennai, an estimate in pavan or savaran commonly uses eight grams per unit. If an ornament is recorded as 2 pavan, the starting recorded weight is 16 grams. Multiply its confirmed eligible grams by the matching 22K or 18K rate for an indicative value. A stone-set piece may have a lower eligible weight than the amount on its original bill, so ask how the evaluator handles that difference.", "When checking gold prices before a T. Nagar visit, look at the published date and purity basis. If a new jewellery shop quotes a retail amount including workmanship, compare a resale offer using the eligible weight and grade of the gold you already own. Ask for an itemised offer and verify which pieces are included. Customers from West Mambalam and nearby areas can check the T. Nagar directions below before travelling."],
      sell: ["Preparing gold for a T. Nagar visit", "If you are coming from West Mambalam, Kodambakkam or Nungambakkam, check the full Duraisamy Road address and branch timings before leaving. Organise pieces according to which ones you may sell and which ones you want to keep. Bring your PAN and Aadhaar cards and available bills or repair records. If you have an old weight in pavan, tell the team how it was recorded.", "For a necklace with earrings or a pair of bangles, ask whether each item can be weighed and tested separately. An itemised offer helps you assess a partial sale if you plan to retain a piece. If a bank holds your jewellery, call ahead to discuss the release steps and documents. If travel to T. Nagar is difficult, share your PIN code with our doorstep valuation team to confirm whether an appointment can be arranged."],
    },
    hosur: {
      rate: ["Hosur gold rate in grams and pavan", "For a gold weight stated in pavan, use eight grams per pavan for an estimate where that is the unit recorded on your bill. Three pavan therefore equals 24 grams. Check the reference date and the tested grade before multiplying the eligible grams by the applicable rate. If the ornament includes stones, the full recorded weight can be greater than the weight used for the sale valuation.", "A quote for a 10 g bar and a quote for an ornament with the same gross weight may have different purity and weight bases. Ask the evaluator to show the rate for the confirmed eligible gold and the payment amount. If you work in a Hosur industrial area and have limited time, call the Taluk Office Road branch beforehand to confirm when you can visit. Record the quote date if you plan to return later."],
      sell: ["Taking gold to the Hosur branch", "Before leaving SIPCOT, the bus stand or another nearby area, check Taluk Office Road directions and the branch opening hours. If your work schedule limits your appointment time, call 9117125555 first and explain the items you would like assessed. Take your PAN card, Aadhaar card and any available item records. Keep damaged or detached pieces together so you can explain which ornament they belong to.", "For families who want to sell only selected jewellery, list those pieces before the appointment. Ask which eligible weights and tested grades are used for each line of the offer, and check the amount payable if you select only one piece. If the jewellery is pledged, obtain the latest lender settlement instructions before arranging a sale valuation. Customers in surrounding localities can also ask whether doorstep assessment is available for their PIN code."],
    },
  };
  const [visitTitle, visitFirst, visitSecond] = visitGuides[cityKey][ratePage ? "rate" : "sell"];

  return <div className={styles.page}>
    <section className={styles.hero}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={ratePage ? "/gold-rate" : "/services/sell-gold"}>{ratePage ? "Gold rates" : "Sell gold"}</Link><span aria-hidden="true">/</span><span aria-current="page">{city.name}</span></nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <h1>{ratePage ? <>Gold Rate Today<br />in <span>{city.searchName}</span></> : <>Gold Buyers in <span>{city.name}</span></>}</h1>
            <p>{ratePage ? `Check the published gold buying reference rate applicable to enquiries in ${city.name}. The rate per gram is a starting point for an estimate; the final selling price depends on tested purity, eligible weight and physical assessment.` : `Looking to sell gold near you in ${city.name}? Aryan Gold Buyers evaluates eligible old jewellery, coins and gold articles. Visit a branch for a clear explanation of the tested purity, eligible weight and available payment methods before you decide.`}</p>
            <div className={styles.actions}><Link className="btn btn-gold" href="#city-valuation">Get Free Gold Valuation <span aria-hidden="true">→</span></Link><Link className="btn btn-outline" href="#city-branches">Find a Branch Near You</Link></div>
            <ul className={styles.trust}><li>Non-destructive testing</li><li>Transparent evaluation</li><li>Clear payment process</li></ul>
          </div>
          <div className={styles.heroImage}><Image src={heroPhoto.src} alt={heroPhoto.alt} width={heroPhoto.width} height={heroPhoto.height} sizes="(max-width: 800px) 100vw, 50vw" quality={75} loading="eager" fetchPriority="high" /></div>
        </div>
      </div>
    </section>

    <section className={styles.rates} aria-labelledby="city-rate-heading">
      <div className="container">
        <div className={styles.rateHeader}><div><h2 id="city-rate-heading">{publication?.status.fresh ? "Today’s Gold Rate" : "Latest Gold Reference Rates"}</h2><p>Published buying reference rates for {city.name}</p></div><Link href="/gold-rate" className="text-button">See all published rates →</Link></div>
        {publication ? <div className={styles.rateGrid}>{[24, 22, 18].map(grade => <div className={styles.rateCard} key={grade}><span>{grade}K Gold</span><strong>{currency.format(publication.rates[grade])}</strong><small>per gram</small></div>)}</div> : <p>Rates are temporarily unavailable. Contact the branch to confirm the applicable reference rate.</p>}
        <div className={styles.rateNote}>{publication?.updatedAt && <p>Published rate updated {formatRateUpdatedAtIst(publication.updatedAt)}.</p>}<p>Online rates are indicative. Final purchase value is determined after physical evaluation and verification.</p></div>
      </div>
    </section>

    {publication && <GoldCalculator rates={publication.rates} live={publication.status.fresh} bookingHref="#city-valuation" />}

    <section id="city-branches" className={`${styles.branches} ${branchStyles.section}`}>
      <div className="container">
        <div className={styles.sectionHeading}><h2>Find Your Nearest Branch<br /><span>in {city.name}</span></h2><p>{city.local}</p></div>
        <div className={styles.branchGrid}>{localBranches.map(({ name, area, city, state, pincode, address, timings, slug, image, url, latitude, longitude, phone }) => <BranchCard key={slug} branch={{ name, area, city, state, pincode, address, timings, slug, image, url, latitude, longitude, phone }} />)}</div>
        {!localBranches.length && <p><Link href="/branch-locator">Check the branch locator</Link> or call for current availability.</p>}
        <div className={styles.branchActions}><Link className="btn btn-outline" href="/branch-locator">Find a Branch on the Map →</Link></div>
      </div>
    </section>

    <section id="city-valuation" className={styles.valuation} aria-labelledby="city-valuation-heading">
      <div className={`container ${styles.valuationGrid}`}>
        <div className={styles.valuationCopy}>
          <h2 id="city-valuation-heading">{ratePage ? "How to Estimate Your Gold Selling Price" : `Sell Your Old Gold in ${city.name}`}</h2>
          <p>{ratePage ? "For example, if you have 10 grams of eligible 22K gold, multiply the 22K per-gram rate by 10. For an ornament containing stones, ask the evaluator which weight is eligible. Compare offers using the same purity and weight, then ask what amount will be paid." : "Bring your gold for a transparent evaluation. Understand eligible weight, tested purity and the applicable rate before reviewing your offer."}</p>
          <h3>{visitTitle}</h3>
          <p>{visitFirst}</p>
          <p>{visitSecond}</p>
          {cityKey === "bengaluru" && (ratePage ? <><p>If you compare a 22K quote from one location with a 24K quote from another, first put both figures on the same purity and weight basis. For a 10-gram jewellery item, ask whether that entire weight is eligible gold. An offer may use a lower weight because of stones or clasps. If you receive a price per ten grams, divide it by ten to compare it with the published per-gram rate. Keep the date and time of each quote so that a change in the reference rate is easier to identify. Use the branch directory above to plan a valuation near your own neighbourhood.</p><p>For mixed-purity items, calculate each group separately and add the reference amounts. A set of ornaments may have different karat markings, so keep the separate weights available when you speak to the branch.</p></> : <><p>If you are starting in Jalahalli or T. Dasarahalli, open the individual north-west Bengaluru branch page for directions and hours. If your journey is from Attiguppe, compare the Vijayanagar and Kengeri listings. Customers near Jayanagar or Bommanahalli can review those addresses, and customers nearer Malleswaram can check the local listing. Make a note of the chain, ring or bangle you intend to have valued and any known weight or purity. If you only want to sell one piece from a set, ask for a separate figure for that piece before deciding.</p><p>Confirm the public business number and the branch’s listed opening hours before leaving home. If you need to discuss a pledge or a missing purchase bill, call first. The branch team can help you understand the relevant documents and assessment process for the item you plan to bring.</p><p>If you have an earlier valuation, bring its date and item details so you can discuss changes in the reference rate, tested grade or eligible weight. Ask for a separate quotation for any ornament you are unsure about selling, and check the final proposed amount before committing to a sale.</p></>)}
          {cityKey === "bengaluru" && !ratePage && <><h3>Compare two gold selling quotes in Bangalore</h3><p>For a customer considering a valuation of a 22K chain and an 18K ring, ask each buyer for separate lines for the two pieces. If the ring contains a stone, ask which measured weight is eligible gold and which tested grade applies to the ring itself. This allows you to compare the same items across quotes, using the actual weight and tested grade rather than comparing two advertised per-gram rates that refer to different purities.</p><p>When making a visit to a Bengaluru branch, confirm the offer’s date and validity, the total payable amount and available payment arrangements. If you are considering keeping the ring, ask for the chain-only offer before making your decision. You can review the <Link href="/blogs/compare-old-gold-buyers-with-itemised-quotes">gold buyer comparison guide</Link> while preparing for your appointment.</p></>}
          {cityKey === "bengaluru" && ratePage && <p>For a mixed jewellery lot in Bengaluru, write down the weight and known markings of each item before using the calculator. If a ring is marked 750 and a chain is marked 916, they may require different grade-specific estimates. Calculate the two figures separately if the eligible weights are known, and verify the actual grade and weight during the branch assessment. If an offer shows a separate adjustment, ask how it was applied and compare the final payable amount before making a decision. The published reference rate and the amount for your particular piece need to be matched on the same basis.</p>}
          {cityKey === "chennai" && (ratePage ? <p>When reading a Chennai rate quoted in pavan or savaran, remember that one pavan equals eight grams. A hypothetical weight of 1.5 pavan represents twelve grams; compare it with a rate per gram by using the matching purity and conversion. If you bring jewellery described in older invoices using a different unit, retain the original record and ask the T. Nagar team to explain the assessed current weight. A jewellery purchase price may include making charges and tax; compare the actual resale offer using the eligible gold weight, tested grade and buying rate. Check the timestamp of the reference rates before travelling to the branch.</p> : <p>Customers planning to visit T. Nagar can keep the address and directions from the branch listing available and check the current opening hours before travelling from another neighbourhood. If you are comparing a jewellery purchase or exchange in the shopping area with selling an existing ornament, obtain the outright sale amount separately and compare the complete purchase invoice, including any applicable making charges. If the ornament has stones, a replaced clasp or other materials, ask the evaluator which gold weight and grade were used for its offer. Bring available ownership records and check whether a specific document is needed if the purchase receipt is missing.</p>)}
          {cityKey === "hosur" && !ratePage && <p>Customers near Taluk Office Road can plan a branch visit around the hours shown in the Hosur listing. If you travel from an industrial area or another locality, confirm the full address and route before leaving. Make a list of the ornaments you are considering for valuation and separate any pieces you intend to keep. Ask for the individual weights, tested grades, rate and payable amount when the team explains the offer. If you are arranging collection of jewellery held by a lender, first confirm the lender’s current release instructions and expected time. Contact the team before booking if you need information about a missing record or an at-home enquiry.</p>}
          <div className={styles.serviceLinks}>
            <Link href="/services/sell-gold"><strong>Sell Gold</strong><span>Understand the valuation and selling process →</span></Link>
            <Link href="/services/release-pledged-gold"><strong>Release Pledged Gold</strong><span>Ask about assistance for eligible pledges →</span></Link>
            <Link href="/services/doorstep-valuation"><strong>Doorstep Valuation</strong><span>Check appointment availability in your area →</span></Link>
          </div>
          <p><Link href="/gold-rate-calculation">Calculate gold value in grams or pavan</Link> · <a href="tel:+919117125555">Call +91 9117 125 555</a></p>
        </div>
        <ServiceForm service="sell-gold" />
      </div>
    </section>

    <section className={styles.faqSection} aria-labelledby="city-faq-heading">
      <div className="container">
        <div className={styles.sectionHeading}><h2 id="city-faq-heading">Frequently Asked Questions</h2><p>What to know before selling gold in {city.name}.</p></div>
        <div className={styles.faqList}>
          <details open><summary>Can I sell old gold without the original bill?</summary><p>Ask the branch before visiting. Bring available purchase and ownership records and check the <Link href="/documents">required documents</Link>.</p></details>
          <details><summary>Can I get a valuation at home?</summary><p><Link href="/services/doorstep-valuation">Request doorstep valuation</Link> and share your PIN code to confirm coverage and appointment availability.</p></details>
          <details><summary>What if my jewellery is pledged?</summary><p>Ask your lender for the current closure amount, then contact our <Link href="/services/release-pledged-gold">pledged gold release service</Link> to discuss eligibility and settlement steps.</p></details>
        </div>
        <div className={styles.localLanguage}>
          <section lang={city.language}><h2>{city.localHeading}</h2><p>{city.localText}</p></section>
          {cityKey === "hosur" && <section lang="kn"><h2>ಹೊಸೂರಿನಲ್ಲಿ ಹಳೆಯ ಚಿನ್ನ ಮಾರಾಟ</h2><p>ತಾಲೂಕು ಕಚೇರಿ ರಸ್ತೆಯ ಶಾಖೆಯ ವಿಳಾಸ, ಸಮಯ ಮತ್ತು ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಚಿನ್ನದ ತೂಕ ಮತ್ತು ಶುದ್ಧತೆಯ ಆಧಾರದಲ್ಲಿ ಮೌಲ್ಯಮಾಪನ ಮಾಡಲಾಗುತ್ತದೆ.</p></section>}
          <div className={styles.actions}><Link className="btn btn-outline" href={ratePage ? "/sell-gold-" + cityKey : "/gold-rate/" + cityKey}>{ratePage ? "Explore Gold Selling Services" : "See Gold Rate Today in " + city.name}</Link><Link className="btn btn-outline" href="/how-it-works">How Valuation Works</Link></div>
        </div>
      </div>
    </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:SITE_URL+"/"},{"@type":"ListItem",position:2,name:ratePage?"Gold rates":"Sell gold",item:SITE_URL+(ratePage?"/gold-rate":"/services/sell-gold")},{"@type":"ListItem",position:3,name:heading,item:SITE_URL+route}]})}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"FAQPage",mainEntity:[
        {"@type":"Question",name:"Can I sell old gold without the original bill?",acceptedAnswer:{"@type":"Answer",text:"Ask the branch before visiting. Bring available purchase and ownership records and check the required documents."}},
        {"@type":"Question",name:"Can I get a valuation at home?",acceptedAnswer:{"@type":"Answer",text:"Request doorstep valuation and share your PIN code to confirm coverage and appointment availability."}},
        {"@type":"Question",name:"What if my jewellery is pledged?",acceptedAnswer:{"@type":"Answer",text:"Ask your lender for the current closure amount, then contact our pledged gold release service to discuss eligibility and settlement steps."}}
      ]})}} />
      {!ratePage && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"Service",name:`Gold valuation in ${city.name}`,serviceType:"Gold valuation and buying",areaServed:{"@type":"City",name:city.name},provider:{"@id":SITE_URL+"#organization"},url:SITE_URL+route})}} />}
  </div>;
}
