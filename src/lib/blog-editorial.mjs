import { parseHTML } from "linkedom";
import { prepareArticle } from "./blog-content.mjs";

const guides = {
  "gold-valuation-process": {
    title: "How Gold Valuation Works When You Sell Old Jewellery",
    metaTitle: "Gold Valuation Process: Weight, Purity and Buying Rate",
    description: "See how a buyer checks gold weight and purity, applies the buying rate, and explains the final amount offered for your jewellery.",
    category: "Selling gold",
    keywords: ["gold valuation", "gold valuation process", "old gold selling price"],
    body: `
      <p>When you take old gold to a buyer, the valuation starts with three things: the weight of the gold-bearing part of the item, the tested purity, and the buying rate used for that purity. Ask the evaluator to show you each figure and explain any adjustments before you decide whether to sell.</p>
      <h2>1. Check what went on the scale</h2>
      <p>Gross weight is the weight of the whole item. The weight used for the offer can be lower if the jewellery contains stones, threads, wax, or other non-gold components. Ask which parts were included, especially if you bring an item with a detachable pendant or a stone-set ring.</p>
      <h2>2. Check how the purity was measured</h2>
      <p>Look at the hallmark if you have one and ask the evaluator to explain the test result. If a piece has a replacement clasp or an older repair, ask whether the components were tested separately. For mixed items, ask for the reading and weight for each group instead of one average across the whole lot.</p>
      <p>Read <a href="/blogs/how-to-read-xrf-gold-testing-report">how to read a gold purity test result</a> if the evaluator shows you an XRF screen.</p>
      <h2>3. Confirm the rate basis before doing the maths</h2>
      <p>If a buyer quotes a rate per gram for the assessed purity, start with the weight used for the offer and multiply it by that rate. For example, at a hypothetical 22K buying rate of ₹8,000 per gram, 9 grams of assessed 22K jewellery gives a reference value of ₹72,000 before any listed adjustments. The 22K rate already accounts for that purity, so applying a separate 22K factor to the same rate would count it twice.</p>
      <p>If the quote starts from a 24K reference rate, ask the evaluator to show how they adjusted it for purity. Check the <a href="/gold-rate">published reference rates</a> and use the <a href="/gold-rate-calculation">calculator</a> to understand the estimate before your visit. The rate above is an example, and an actual offer depends on the branch assessment.</p>
      <h2>What to ask before accepting</h2>
      <p>Ask for a breakdown of the net weight, tested karat, rate, adjustments and amount you would receive. Confirm the payment method and check which documents the branch needs to complete the transaction. If you want to compare offers, <a href="/blogs/compare-gold-valuation-offers">compare the same items and figures</a>.</p>
      <p>See <a href="/services/sell-gold">what to bring when selling gold</a> or <a href="/branch-locator">find an Aryan Gold Buyers branch</a>.</p>`,
  },
  "how-to-read-xrf-gold-testing-report": {
    title: "How to Read an XRF Gold Purity Test Result",
    metaTitle: "XRF Gold Purity Test: How to Read Au% and Karat",
    description: "Understand gold percentages, parts per thousand and karat on an XRF screen, and what to confirm before comparing an offer.",
    category: "Gold purity",
    keywords: ["gold purity test", "XRF gold testing report", "how to test gold purity"],
    body: `
      <p>On an XRF gold purity screen, <strong>Au</strong> is the symbol for gold. A reading of 91.6% Au means the instrument reported 91.6% gold at the point tested. Some reports express the same figure as 916 parts per thousand, which is associated with the 22K hallmark grade.</p>
      <h2>Read the unit before comparing figures</h2>
      <table>
        <thead><tr><th scope="col">Example Au reading</th><th scope="col">Parts per thousand</th><th scope="col">Corresponding hallmark grade</th></tr></thead>
        <tbody><tr><td>91.6%</td><td>916</td><td>22K</td></tr><tr><td>75.0%</td><td>750</td><td>18K</td></tr><tr><td>58.5%</td><td>585</td><td>14K</td></tr></tbody>
      </table>
      <p>Other symbols, such as Ag for silver and Cu for copper, show other elements detected in the sample area. If the screen shows several readings, ask which reading belongs to each piece and which unit the evaluator is using.</p>
      <h2>Ask where the item was tested</h2>
      <p>XRF measures the surface at the point scanned. A soldered joint, a coating or a different component can affect a reading. For a pendant and chain, ask whether each component needs its own reading. If the result differs from the hallmark, ask the evaluator to explain the difference and whether another suitable spot can be checked.</p>
      <p>The <a href="https://www.bis.gov.in/hallmarking-overview/consumer-protection/?lang=en">BIS consumer guidance</a> explains how to get jewellery purity tested at a recognised centre. If you need an independent report, ask the centre what method it will use and how that method may affect the item.</p>
      <h2>Use the reading alongside the weight and rate</h2>
      <p>A purity reading tells you one part of the valuation. The quote also depends on the weight the buyer uses and the buying rate for the assessed purity. Ask to see all three figures, plus any adjustments, before comparing offers.</p>
      <p>Read <a href="/blogs/gold-hallmark-and-xrf-results-differ">what to do if the hallmark and test result differ</a> or <a href="/how-it-works">see how gold testing works at Aryan Gold Buyers</a>.</p>`,
  },
  "gold-valuation-certificate": {
    title: "Gold Valuation Certificate, Assay Report or Buyer Quote?",
    metaTitle: "Gold Valuation Certificate vs Assay Report and Quote",
    description: "Compare an appraisal, a purity test report and an offer to buy. Learn which document to request for selling, insurance or a loan.",
    category: "Selling gold",
    keywords: ["gold valuation certificate", "gold valuation report", "gold purity test certificate"],
    body: `
      <p>A gold valuation certificate usually refers to a written appraisal for a stated purpose. Before paying for one, ask the organisation requesting it which document it accepts and who needs to issue it. A purity report and a buyer’s offer answer different questions.</p>
      <h2>Which document do you need?</h2>
      <table>
        <thead><tr><th scope="col">Document</th><th scope="col">What it tells you</th><th scope="col">Who to ask</th></tr></thead>
        <tbody>
          <tr><td>Valuation or appraisal</td><td>An assessed value as of a date, for a specified purpose.</td><td>The organisation requesting it can tell you the issuer and report format it accepts.</td></tr>
          <tr><td>Assay or purity report</td><td>What was tested, how it was tested and the purity result.</td><td>Ask a BIS-recognised assaying and hallmarking centre about consumer testing.</td></tr>
          <tr><td>Gold buyer’s quote</td><td>The amount a buyer offers for particular items after assessment.</td><td>Ask the buyer for the weight, purity, rate and adjustments used.</td></tr>
          <tr><td>Lender’s collateral assessment</td><td>The lender’s record of the pledged item and how it was valued for the loan.</td><td>Ask the lender which records it issues and whether it accepts a third-party report.</td></tr>
        </tbody>
      </table>
      <h2>What to check on a written appraisal</h2>
      <p>Check the item description, weight, purity, valuation date and purpose. If the value includes stones or workmanship, ask how those were treated. For insurance or estate paperwork, confirm what the recipient requires before sharing or paying for a report.</p>
      <h2>If your goal is to sell old gold</h2>
      <p>Ask the buyer what documents to bring and have the item assessed for a current offer. An older appraisal can be useful background, but rates and the basis of valuation may differ. Compare the final offers, not the appraisal value alone.</p>
      <p>For a separate purity check, see the <a href="https://www.bis.gov.in/hallmarking-overview/consumer-protection/?lang=en">BIS guidance on consumer testing</a>. To prepare for a sale, see the <a href="/blogs/gold-valuation-process">Aryan Gold Buyers valuation guide</a> and the <a href="/documents">document checklist</a>.</p>`,
  },
  "how-to-sell-old-gold-jewellery-without-a-bill": {
    title: "Can You Sell Old Gold Without the Purchase Bill?",
    metaTitle: "How to Sell Gold Without a Bill | Aryan Gold Buyers",
    description: "Missing a gold purchase bill? Learn what to confirm with the branch, what records may help and what to check before you visit.",
    category: "Selling gold",
    keywords: ["how to sell gold without bill", "sell gold without bill", "can i sell gold without bill"],
    body: `
      <p>If the purchase bill for your old gold is missing, contact the branch before travelling. Tell the team what you own, how you acquired it and what documents you still have. The branch can explain whether it can evaluate the item and which documents it would need to complete a purchase.</p>
      <h2>What to tell the branch</h2>
      <p>Explain whether the piece was bought for you, gifted to you, or inherited. Mention if the original jeweller is known and whether you have a digital invoice, repair receipt, hallmark details or other records. These details help the branch understand the situation. Ask which records it can accept for your transaction.</p>
      <h2>Look for a replacement record</h2>
      <p>Search old emails and messages for the invoice and ask the original jeweller whether it can issue a copy. If a relative gave you the item, ask whether they have a purchase record. If it was inherited or is jointly owned, explain that when you call so you can check whether additional documents or consent are needed.</p>
      <h2>What to bring if the branch confirms the visit</h2>
      <ul>
        <li>The item you want evaluated, with any detachable pieces kept together.</li>
        <li>The identity and ownership documents the branch asks you to bring. Use the <a href="/documents#physical-gold">Aryan Gold Buyers document checklist</a> as a starting point.</li>
        <li>Any invoice copy, certificate, or other supporting record the branch has confirmed it can review.</li>
      </ul>
      <h2>At the valuation</h2>
      <p>Ask the evaluator to explain the weight used for the offer and the tested purity. The test helps determine the value of the gold. Keep your identity and ownership records available for the separate transaction checks. Confirm the amount and payment method if you decide to sell.</p>
      <p>For a visit, <a href="/branch-locator">find a branch</a> and ask what to bring. If the bill is missing and the jewellery is still with a lender, check the <a href="/blogs/how-to-release-pledged-gold">pledged jewellery release checklist</a> first.</p>`,
  },
  "how-to-check-gold-purity": {
    title: "How to Check Gold Purity Before Selling Jewellery",
    metaTitle: "How to Check Gold Purity: HUID and XRF Explained",
    description: "Learn what 916 and 750 mean, how to verify a HUID, what XRF measures and what to ask if a test differs from the hallmark.",
    category: "Gold purity",
    keywords: ["how to check gold purity", "gold purity test", "how to check gold purity at shop"],
    body: `
      <p>Start by looking for a hallmark and a purity mark such as 22K916 or 18K750. Where the jewellery has a six-character HUID, use the Verify HUID feature in the BIS Care app. If you plan to sell the piece, ask the branch to explain its current purity reading and what weight it will use for the offer.</p>
      <h2>What the numbers on a hallmark mean</h2>
      <table>
        <thead><tr><th scope="col">Mark</th><th scope="col">Karat</th><th scope="col">Fineness</th></tr></thead>
        <tbody><tr><td>916</td><td>22K</td><td>916 parts gold per thousand</td></tr><tr><td>750</td><td>18K</td><td>750 parts gold per thousand</td></tr><tr><td>585</td><td>14K</td><td>585 parts gold per thousand</td></tr></tbody>
      </table>
      <p>Check the inscription and compare the HUID lookup with the item. The <a href="https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/hallmarking-faq/?lang=en">BIS hallmarking FAQ</a> explains the marks and verification process.</p>
      <h2>What a shop purity test measures</h2>
      <p>X-ray fluorescence, or XRF, reports the elemental composition of the area it measures. A reading can be affected by surface coatings or by testing a different component, such as a soldered joint. If a clasp, chain and pendant have different construction, ask which parts were tested and whether the readings differ.</p>
      <h2>When the reading differs from the mark</h2>
      <p>Ask the evaluator to repeat the reading on another suitable part of the item and explain which reading is used in the offer. If you need a separate purity check, you can ask a BIS-recognised assaying and hallmarking centre about its testing options. Ask how any proposed test would affect the item before agreeing.</p>
      <p>For selling, purity is one input. Also check the measured gold weight, any stones excluded, the buying rate per gram and the final amount offered. <a href="/how-it-works">See how branch valuation works</a> or consult the <a href="/blogs/compare-gold-valuation-offers">guide to comparing offers</a>.</p>`,
  },
  "sell-my-gold-step-by-step-process-to-get-the-best-cash-value-today": {
    title: "How to Sell Old Gold for the First Time",
    metaTitle: "How to Sell Gold: A First-Time Seller’s Checklist",
    description: "Prepare for a first gold sale, check what the branch weighs and tests, compare the offer, and confirm payment before accepting.",
    category: "Selling gold",
    keywords: ["how to sell gold", "how to sell old gold", "first time selling gold"],
    body: `
      <p>To sell old gold, choose a branch, check which documents you need, and have the item weighed and tested. Ask for the purity, net gold weight, rate and final offer. Decide whether to sell after you have the breakdown and understand the payment process.</p>
      <h2>Before leaving home</h2>
      <p>Set aside only the items you are considering selling. Keep pieces with stones, detachable pendants or different purities separate where possible. Check the branch address and current hours. If you do not have the original invoice, ask which documents you should bring or read the <a href="/blogs/how-to-sell-old-gold-jewellery-without-a-bill">missing purchase bill guide</a>.</p>
      <h2>During the valuation</h2>
      <ol>
        <li>Watch how the item is weighed and ask which parts were included in the weight used for the quote.</li>
        <li>Ask how the team checked purity and which reading applies to each piece.</li>
        <li>Write down the rate used, any adjustment, and the final amount. Compare offers using the same items and inputs.</li>
      </ol>
      <h2>Common mistakes on a first visit</h2>
      <p>Avoid comparing one buyer’s rate per gram with another buyer’s final offer. A retail rate for new jewellery can include costs that will not be part of a resale offer. If an offer leaves out the net gold weight or the tested karat, ask for those figures before deciding.</p>
      <h2>Before accepting payment</h2>
      <p>Ask which payment method is available and what record you will receive. Check the transaction details for the actual items you sell. If you prefer to have gold evaluated at home, <a href="/services/doorstep-valuation">check if doorstep valuation is available</a> at your PIN code.</p>
      <p>Read <a href="/services/sell-gold">Aryan Gold Buyers’ selling procedure</a> and <a href="/branch-locator">find a branch near you</a>.</p>`,
  },
  "gold-hallmark-and-xrf-results-differ": {
    id: 2000003,
    title: "Why a Gold Hallmark and an XRF Reading Can Differ",
    metaTitle: "Gold Hallmark vs XRF Reading: What to Ask the Buyer",
    description: "If a gold purity test differs from the hallmark, learn what can affect the reading and what to ask before accepting an offer.",
    category: "Gold purity",
    image: "/valuation-weight.webp",
    keywords: ["gold purity test", "how to check gold purity at shop", "gold hallmark verification"],
    body: `
      <p>If a gold purity test shows a different result from the hallmark, ask the buyer to show you the reading, name the part they tested and explain which reading they used for the valuation. Record both the mark and the reading if you want to get a second opinion.</p>
      <h2>What the hallmark and the test tell you</h2>
      <p>The hallmark states the fineness certified for the jewellery. An XRF test measures the composition at the surface area it checks. For example, a 916 stamp means a fineness of 916 parts per thousand, but a reading taken on a repaired joint or a replacement clasp may represent a different part of the piece.</p>
      <p>If the item has a HUID, check the record through the BIS Care app. BIS explains how to do that in its <a href="https://www.bis.gov.in/hallmarking-overview/consumer-protection/?lang=en">consumer hallmarking guidance</a>.</p>
      <h2>Ask three questions before comparing offers</h2>
      <ol>
        <li><strong>Where was the reading taken?</strong> Ask whether a clasp, joint or coated surface was tested. Ask if a second reading on another suitable part would help explain the difference.</li>
        <li><strong>What gold weight was used?</strong> If the jewellery contains stones or a detachable pendant, ask whether the weights were recorded separately.</li>
        <li><strong>Which purity was applied to the quote?</strong> Compare offers for the same piece using the same net weight and know which karat each buyer used.</li>
      </ol>
      <h2>When to ask for a second assessment</h2>
      <p>If the result is still unclear, pause the sale and ask a BIS-recognised assaying and hallmarking centre about an independent test. Ask what the test involves and whether it requires taking material from your jewellery before proceeding.</p>
      <p>For other ways to check a mark, read <a href="/blogs/how-to-check-gold-purity">how to check gold purity</a>. For the buying process, see <a href="/how-it-works">how Aryan Gold Buyers tests and values gold</a>.</p>`,
  },
  "old-gold-rate-today": {
    title: "Old Gold Selling Price Today: How to Read the Rate",
    metaTitle: "Old Gold Selling Price Today: Rate and Offer Guide",
    description: "Check the published gold rate and learn how tested purity, net gold weight and the buyer’s rate affect your old gold offer.",
    category: "Gold rates",
    keywords: ["old gold selling price today", "old gold selling rate", "gold selling rate today"],
    body: `
      <p>To check the old gold selling price today, start with the <a href="/gold-rate">published gold rate by purity</a> and check when it was updated. Use that rate as a reference. A buyer works out your offer using the item’s measured gold weight, the tested purity and the buying rate they apply.</p>
      <h2>Match the rate to the purity</h2>
      <p>Compare a 22K item with a 22K rate. If a quote uses a 24K reference rate, ask how it was adjusted for your item’s tested purity. The invoice price for new jewellery can include making charges and other costs that are separate from the resale value of its gold.</p>
      <h2>Use the gold weight in the estimate</h2>
      <p>A ring can weigh more on the scale than the gold used for its valuation. For example, if a 12-gram ring includes 2 grams of stones and fittings, the estimated metal weight is 10 grams. A physical assessment confirms what can be used in the calculation.</p>
      <p>Try the <a href="/gold-rate-calculation">gold calculator</a> using the estimated metal weight and closest known purity. Ask the buyer about any difference between that estimate and the actual offer.</p>
      <h2>Compare the final amount</h2>
      <p>Record the tested karat, net gold weight, buying rate per gram and any adjustment for each quote. Compare the amount the buyer actually offers for the same jewellery, and ask how payment will be made before accepting.</p>
      <p>For an in-person quote, review <a href="/services/sell-gold">what to bring when selling old gold</a> and check your <a href="/branch-locator">nearest branch</a>.</p>`,
  },
  "10-gram-gold-rate-today": {
    title: "10 Gram Gold Rate Today: How to Estimate Selling Value",
    metaTitle: "10 Gram Gold Rate Today by Purity",
    description: "Find the published gold rate, calculate the reference value of 10 grams and understand what changes the final sale offer.",
    category: "Gold weights",
    keywords: ["10 gram gold rate today", "10 gram gold selling value"],
    body: `
      <p>For the 10 gram gold rate today, check the <a href="/gold-rate">published per-gram rate</a> for your purity and multiply it by 10. Use the update time shown on the rate page. Ten grams of 22K and ten grams of 24K represent the same weight but a different amount of pure gold.</p>
      <h2>Calculating the reference value</h2>
      <ol>
        <li>Choose the appropriate karat on the rate page.</li>
        <li>Check that the rate is quoted per gram.</li>
        <li>Multiply the selected per-gram rate by the estimated gold weight.</li>
      </ol>
      <p>You can enter those details in the <a href="/gold-rate-calculation">gold value calculator</a>. If the published rate is unavailable and the calculator shows a demo rate, use the result only to understand how the estimate works.</p>
      <h2>When 10 grams on the scale is less than 10 grams of gold</h2>
      <p>Stones, clasps and non-gold parts can contribute to the total weight. A buyer checks the weight used for the quote and tests the purity. Ask which rate applied to that purity and which adjustments were made. Use the same figures when comparing two offers.</p>
      <h2>Before visiting a branch</h2>
      <p>Bring the item and check the <a href="/documents">document list</a>. If you have a purchase bill or certificate, bring it with you. If either is missing, ask the branch what you should bring for your transaction.</p>`,
  },
  "how-to-release-pledged-gold": {
    title: "Gold Loan Closure and Pledged Jewellery Release Checklist",
    metaTitle: "Gold Loan Closure: How to Collect Pledged Jewellery",
    description: "Ask your lender for the payoff amount, confirm collection requirements and check your pledged jewellery against the receipt.",
    category: "Gold loans",
    keywords: ["gold loan closure", "release pledged gold", "gold loan closure documents"],
    body: `
      <p>Before closing a gold loan, ask your lender for the total amount due and the date through which that amount is valid. Ask where to pay, which documents to bring and when and where you can collect the jewellery. The lender controls the release process for your account.</p>
      <h2>Before paying the balance</h2>
      <p>Have the loan account number and pledge receipt available. Ask for an itemised payoff amount that shows the principal, interest and any charges. If a quoted amount has expired, ask for an updated figure before you pay.</p>
      <p>Confirm how the lender will verify your identity and whether the borrower must collect the items in person. If you are missing the pledge receipt or need an authorised person to collect the gold, ask the lender what it accepts for your situation.</p>
      <h2>At collection</h2>
      <ol>
        <li>Keep the dated payment acknowledgement and ask how the lender confirms the account is closed.</li>
        <li>Bring the documents the lender requested. Check the number and description of items against the pledge record before acknowledging receipt.</li>
        <li>If something is missing or looks different, ask the branch to record the discrepancy and give you a reference before you leave.</li>
      </ol>
      <p>If you intend to sell after release, compare the lender’s total payoff with a separate valuation estimate. The amount you owe and the eventual buying offer can differ. For help with an eligible bank or NBFC pledge, <a href="/services/release-pledged-gold">see how pledged-gold release assistance works</a>. If the gold has already been returned, use the <a href="/services/sell-gold">old-gold selling guide</a>.</p>`,
  },
  "sell-gold-from-home-checklist": {
    id: 2000001,
    title: "Selling Gold from Home: A Doorstep Valuation Checklist",
    metaTitle: "Sell Gold from Home: Doorstep Valuation Checklist",
    description: "Learn what to confirm before a doorstep gold valuation, what to have ready and how to review the offer at home.",
    category: "Selling gold",
    image: "/valuation-weight.webp",
    keywords: ["sell gold from home", "doorstep gold valuation", "gold valuation near me"],
    body: `
      <p>If you want to sell gold from home, first confirm that your area is covered and what happens during the visit. A doorstep valuation lets you review the tested purity, the weight used and the offer before you decide whether to sell.</p>
      <h2>Before booking</h2>
      <ul>
        <li>Share your area or PIN code and ask the team to confirm the appointment. Check the visitor’s name or appointment reference through the business’s published contact number.</li>
        <li>Ask whether there is a visit charge or any condition if you decide to keep the jewellery. Confirm which types of gold the visit can assess.</li>
        <li>Ask what documents to have available if you choose to sell. Keep the invoice or hallmark details nearby if you already have them.</li>
      </ul>
      <p>Use the <a href="/services/doorstep-valuation">doorstep valuation page</a> to request a visit and check coverage. If you would rather bring the items in, choose a branch from the <a href="/branch-locator">branch locator</a> and check its opening hours.</p>
      <h2>During the valuation</h2>
      <p>Keep items of different purities separate where you can. Ask what was weighed and whether stones or other parts were treated separately. For a chain and a detachable pendant, you can ask for a separate weight and purity reading for each piece.</p>
      <p>Ask for the net gold weight, the tested karat, the buying rate applied and the amount offered. You can compare that figure with a <a href="/gold-rate-calculation">gold value estimate</a>, taking into account any difference in weight and purity.</p>
      <h2>If you accept the offer</h2>
      <p>Confirm the payment method and what record you will receive. Keep the transaction details for your records. If you need time to compare offers or the process differs from what was agreed, pause and confirm the next step through the business’s published number.</p>
      <p>For more preparation, read the <a href="/documents">gold-selling document checklist</a> and <a href="/blogs/compare-gold-valuation-offers">how to compare two valuation quotes</a>.</p>`,
  },
  "compare-gold-valuation-offers": {
    id: 2000002,
    title: "Why Two Gold Buyers Can Quote Different Prices",
    metaTitle: "Compare Gold Valuation Offers: Weight, Purity and Rate",
    description: "Compare old gold offers using the same pieces, net weight, tested karat, buying rate and final amount payable.",
    category: "Selling gold",
    image: "/valuation-weight.webp",
    keywords: ["gold valuation", "old gold selling price", "gold selling rate"],
    body: `
      <p>Two buyers can quote different prices for the same jewellery because they use different assessed weights, purity readings, buying rates or adjustments. To compare the offers, ask for the same details from each buyer and write down the amount you would receive.</p>
      <h2>Ask each buyer for the same five figures</h2>
      <ol>
        <li><strong>Gross weight:</strong> What did the whole item weigh on the scale?</li>
        <li><strong>Net gold weight:</strong> What weight did the buyer use after allowing for stones, clasps or other parts?</li>
        <li><strong>Tested purity:</strong> What karat reading did the buyer use, and was it checked on more than one part?</li>
        <li><strong>Rate and adjustments:</strong> What buying rate per gram applies to that karat, and is any other amount deducted?</li>
        <li><strong>Final offer:</strong> What amount would you receive, and by what payment method?</li>
      </ol>
      <h2>A worked comparison</h2>
      <p>Suppose two buyers assess the same piece as 10 grams of 22K gold. Buyer A offers a hypothetical rate of ₹8,000 per gram and lists a ₹500 adjustment. Buyer B quotes ₹7,960 per gram with no further adjustment. A’s final offer is ₹79,500 and B’s is ₹79,600. A higher advertised rate per gram can still lead to a lower payout.</p>
      <p>These figures illustrate the calculation. Compare actual quotes against the <a href="/gold-rate">published rates</a> at the time of valuation, and check that the rates refer to the same purity.</p>
      <h2>When a weight or purity reading differs</h2>
      <p>Ask to see what was weighed and which part was tested before deciding. If a stone-set piece is included in one buyer’s total weight, confirm how that buyer accounted for the stone. For a mixed set, get a breakdown item by item rather than relying on one average.</p>
      <p>Use the <a href="/gold-rate-calculation">gold calculator</a> to estimate a starting value, then review <a href="/how-it-works">how gold is tested at a branch</a> or <a href="/services/sell-gold">prepare for an old-gold valuation</a>.</p>`,
  },
};

const revisedOn = "2026-12-11";

export function applyEditorialGuides(imported) {
  const existing = new Map(imported.map(post => [post.slug, post]));
  const originalGuides = Object.entries(guides).flatMap(([slug, { body, keywords, ...guide }]) => {
    const previous = existing.get(slug);
    if (!previous && !guide.id) return [];
    const article = prepareArticle(parseHTML(`<html><body>${body}</body></html>`).document);
    return [{
      ...previous,
      ...guide,
      ...article,
      slug,
      status: "published",
      publishedAt: previous?.publishedAt ?? revisedOn,
      modifiedAt: revisedOn,
      source: { keywords: keywords.map(keyword => ({ keyword })) },
    }];
  });
  const replaced = new Set(originalGuides.map(guide => guide.slug));
  return [...originalGuides, ...imported.filter(post => !replaced.has(post.slug))];
}
