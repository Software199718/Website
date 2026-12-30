import { legacyGuideCases } from "./legacy-guide-cases.mjs";
import { guideCases } from "./guide-cases.mjs";

const groups = {
  components: {
    prepare: "Keep the jewellery as it is when you first present it. Note any parts that detach, loose pieces, repairs, replaced fastenings and decorative materials. If retaining a component matters to you, tell the evaluator before the piece is handled. Make a photograph or a simple drawing for your own inventory if it is difficult to describe the part in words.",
    check: "Ask for an explanation of the measured gross weight, the eligible gold weight and the tested grade. Where components differ, ask which reading or rate applies to each. If an offer is a combined total, ask how it was calculated and which parts are included. This makes a second assessment easier to compare, particularly if the piece has more than one grade or material.",
    decide: "Keep the valuation details and your item inventory together. If you decide to keep a component or withdraw one piece from a proposed sale, request the updated scope and payable amount. The <a href=\"/how-it-works\">gold evaluation guide</a> explains the assessment process, and the <a href=\"/documents\">document checklist</a> helps you prepare for a visit.",
  },
  decisions: {
    prepare: "Before making a financial commitment, decide how much you need for the intended expense and when it is due. Write that figure on a separate note from your valuation records. List the jewellery you are willing to have assessed and the pieces that have personal significance or belong to another person. Confirm ownership and involve the appropriate owner in any decision about the item.",
    check: "Request an itemised offer so you can compare what one piece would contribute with what several pieces would contribute. Write down the net payable amount as well as the tested weight, purity and rate used. If payment timing matters, ask which payment method applies and when the funds are expected to be available. Keep the expense and the sale decision independent until those details are confirmed.",
    decide: "Review the figures at a time when you can make a considered decision. If you have a quote from a previous visit, confirm whether its validity has expired. You can request a personal assessment via <a href=\"/services/sell-gold\">Sell Gold</a> and check <a href=\"/gold-rate-calculation\">the gold value calculator</a> for an indicative starting estimate.",
  },
  records: {
    prepare: "Make your own inventory before the appointment, using one row per piece. Record a short description, distinguishing markings, any available receipt, the owner and whether the item is for evaluation or potentially for sale. Keep the information in a secure place, especially if it includes personal identity or financial details.",
    check: "During the evaluation, compare the written or verbal figures with the item you brought. Ask whether the figure is gross weight or eligible gold weight and which tested grade it relates to. Note the date and applied rate. If a record does not match the item, raise it with the evaluator and request a clear explanation before relying on the quotation.",
    decide: "Ask the branch what documentation it requires for the circumstances, including any missing invoice or ownership questions. Review the actual item scope and final amount if you proceed, and keep relevant transaction and payment records. Check the <a href=\"/documents\">documents required for a gold sale</a> before arranging a visit.",
  },
  visits: {
    prepare: "Check the public branch address and its location-specific hours. Keep the number of the branch or business available if you need to confirm an appointment, ask about parking or clarify a landmark. If travelling by public transport or from another city, consider the time needed before and after your assessment. If the item is pledged, confirm whether it must be collected separately first.",
    check: "When you contact the team, describe the jewellery and any questions about its records, repairs or ownership. Explain which service you are seeking, whether the gold is already with you, and the locality where you need assistance. If requesting an at-home appointment, ask about PIN-code coverage, eligibility and the confirmed arrival arrangements.",
    decide: "At the evaluation, request the measured weight, tested grade, applicable rate and final proposed amount. If the schedule changes or you need time to compare an offer, ask how to arrange a later visit. Find the location through the <a href=\"/branches#branch-map\">branch locator</a> or use <a href=\"/services/doorstep-valuation\">doorstep valuation enquiries</a> for coverage information.",
  },
  markings: {
    prepare: "Read markings in good light and note where they appear, such as inside the band, on a clasp or on a separate pendant. Keep the original purchase record if available. A marking is a useful clue to the stated grade, but wear, earlier repairs, replacement parts or uncertainty about authenticity can make a physical evaluation necessary.",
    check: "Ask what measurement or test the evaluator used and which component it relates to. If an ornament has several metals, record the results for the parts separately. When a purity is expressed as fineness per thousand, divide by ten to express the nominal percentage; a grade specific to one component cannot automatically be assigned to all the other components.",
    decide: "Once you have the assessed grade, ask the evaluator to match it with the eligible gold weight and the corresponding rate. Discuss any difference from the original mark before comparing another buyer's quote. The <a href=\"/how-it-works\">gold assessment steps</a> explain the process, and the <a href=\"/gold-rate\">published reference rates</a> provide a starting point for a calculation.",
  },
  tests: {
    prepare: "Describe the part of the item involved, including whether it is original, repaired or made from a different metal. Note what information came from an invoice, photograph, stamp or previous test, and which facts still need to be assessed. Keep those records separate from your expectations about the amount you may receive.",
    check: "A physical test reading relates to the area and material actually assessed. If a jewellery item has a stone setting, a coating, a soldered section or several grades, ask which areas were checked and how the readings were interpreted. Ask how the eligible weight was determined, as applying a gold rate to the weight of every material in an ornament can produce an unrealistic estimate.",
    decide: "If two readings or quotes differ, ask for an explanation of the difference and try comparing the same component under the same conditions. The final offer depends on the actual assessed jewellery and verification. Read <a href=\"/how-it-works\">how the valuation works</a> and retain the actual itemised details if you intend to obtain a second opinion.",
  },
  units: {
    prepare: "Write the original number and unit together before converting it, and keep the source document or product label available. In jewellery records, a pavan or savaran is eight grams, whereas a traditional tola is approximately 11.6638 grams and a troy ounce is approximately 31.1034768 grams. These units are different; use the conversion factor appropriate to the actual wording on the record.",
    check: "After converting, keep the raw figure at useful precision for the initial calculation. Check whether the figure describes all of the jewellery, its eligible gold weight or the fine-gold content. If comparing two items, make each conversion separately and record its associated grade. A matching unit by itself does not establish that both items contain the same amount of gold.",
    decide: "A conversion only expresses the stated quantity in a new unit. Ask for measured eligible grams and tested grade before calculating a sale estimate. Use the <a href=\"/blogs/gold-weight-conversion-chart\">gold weight conversion chart</a> to check other quantities or the <a href=\"/gold-rate-calculation\">gold calculator</a> to estimate from known inputs.",
  },
  weighing: {
    prepare: "Use an inventory with a separate line for each jewellery item and any removable or loose components. If you have only a home scale or receipt, record that reading as a preliminary figure and describe what was weighed, including packaging, stones or attached parts. A home measurement is useful for preparation but will need confirmation during assessment.",
    check: "Ask for both the gross reading and the eligible gold weight that the evaluator uses. When two figures differ, find out which component explains the difference. Record the tested grade alongside the eligible weight, since equal eligible grams of different grades can lead to different quote amounts. If more than one item is present, check which item each reading describes.",
    decide: "Use the measured eligible weight with the matching grade rate for an indicative calculation. Ask the buyer to explain any adjustments and the total payable amount. The <a href=\"/gold-rate-calculation\">gold calculator</a> helps with estimates, while <a href=\"/how-it-works\">the assessment steps</a> explain what is checked at a valuation.",
  },
  quotes: {
    prepare: "Set up a simple comparison headed with the jewellery item and the valuation date. Record the quote currency, unit and grade, whether it is a reference buying rate or a retail selling price, and the source of the figure. Where prices were published at different times, keep their timestamps so changes can be distinguished from differences in the valuation method.",
    check: "Convert all rates to a common unit before comparing them, match each rate to the assessed grade, and use the eligible gold weight recorded for that piece. If a quote contains adjustments, ask for their meaning and verify that the same component has not been counted twice in your own calculation. Compare the proposed final payable amounts for the same items.",
    decide: "Ask when the quote was issued, its validity and whether a new assessment or rate is needed if you return later. Check <a href=\"/gold-rate\">Aryan's published gold reference rates</a> and use <a href=\"/gold-rate-calculation\">the calculator</a> to understand the estimate. Confirm the actual offer after a physical assessment.",
  },
  market: {
    prepare: "Start with the original rate publication and record the date, grade, currency and measurement unit. If a source reports a benchmark rather than a local buying quote, retain that description. A historical series, a forecast and a current published reference are different types of information, so their figures should be interpreted in their own context.",
    check: "For a like-for-like comparison, convert each rate to the same weight unit and currency, and confirm the purity basis. Check whether a current quote is tied to an earlier publication or updated later in the day. If you already have a valuation, note the date of the actual offer and the grade and eligible grams that were used.",
    decide: "Price movements do not guarantee what a future sale would pay. If you plan to sell an item, request its actual assessment and compare the confirmed amount with your plans. The <a href=\"/gold-rate\">published gold rates</a> display the reference information available on our website and the <a href=\"/gold-rate-calculation\">calculator</a> helps translate a rate into an indicative value.",
  },
  payoff: {
    prepare: "Use the lender's official channel to obtain the latest written information. Keep the loan reference, borrower details, pledged-item description, previous statement and any payment confirmations together. Do not use an old screenshot or an amount remembered from an earlier conversation as a definitive current payoff figure.",
    check: "Ask the lender which date the quoted figure applies to, what amounts it includes, the payment method and how the payment will be recorded against the loan. If a payment was already made, request confirmation against the correct reference. Also ask whether the amount quoted results in full closure, partial payment or another status under that specific loan's terms.",
    decide: "Confirm the place, timing, identity requirements and process for actually collecting jewellery after the relevant conditions are met. If planning to sell after release, keep the lender's amounts separate from a future sale assessment. See <a href=\"/documents#release-pledged-gold\">the pledged-gold document guide</a> and enquire about <a href=\"/services/release-pledged-gold\">eligible pledge assistance</a>.",
  },
  release: {
    prepare: "Before arranging collection, use the lender's official support channel to confirm the loan status and its current release requirements. Obtain the current reference, pledged item or packet record, payment details where applicable, and borrower identification requirements. Do not assume that an abbreviated message or an old loan slip contains all information needed for collection.",
    check: "Ask where the jewellery is held, who is authorised to collect it, the collection date or appointment procedure and which records the lender will issue after release. If there are several loans or pieces, keep the information for each separate. If an item or status differs from the expected record, contact the lender to resolve the discrepancy before depending on its release.",
    decide: "Keep the confirmation and transaction references for your records. A later jewellery sale valuation depends on actual collection and assessment of the items, so confirm the timing before planning another transaction. The <a href=\"/documents#release-pledged-gold\">required documents guide</a> and <a href=\"/services/release-pledged-gold\">pledged gold assistance page</a> explain what to bring and how to enquire.",
  },
};

function guideGroup(post) {
  const slug = post.slug;
  if (post.category === "Branch visit guides") return "visits";
  if (post.category === "Gold investment") return "market";
  if (post.category === "Gold purity") return /stamp|hallmark|huid|fineness|karat|grade/.test(slug) ? "markings" : "tests";
  if (post.category === "Gold weights") return /converting|conversion|pavan|tola|ounces|milligrams/.test(slug) ? "units" : "weighing";
  if (post.category === "Gold rates") return /forecast|holiday|ibja|screenshot|international|across-cities|timing/.test(slug) ? "market" : "quotes";
  if (post.category === "Gold loans") return /pay|quote|balance|statement|interest|renewal|amount/.test(slug) ? "payoff" : "release";
  if (/appointment|visit|travel|doorstep|commuting|address|branch/.test(slug)) return "visits";
  if (/selling-a-gold|selling-gold-studs|selling-gold-jhumkas|selling-a-broken|selling-jewellery-you-no-longer|include-a-pendant|temple-jewellery|matching-partner/.test(slug)) return "components";
  if (/expense|deposit|course|appliance|repair|decid|keep-it|exchange|replacement|purchase-later|inherited|sale-proceeds|piece-to-sell|may-change/.test(slug)) return "decisions";
  return "records";
}

export function guideCaseSection(post) {
  const example = guideCases[post.id] ?? legacyGuideCases[post.slug];
  if (!example) return null;
  const [scenario, record, resolve] = example;
  const guide = groups[guideGroup(post)];
  return ["practical-case-checklist", "Worked example and preparation checklist", `<p>${scenario}</p><p>${record}</p><p>${resolve}</p><h3>Before the valuation or enquiry</h3><p>${guide.prepare}</p><h3>What to check in the quote or records</h3><p>${guide.check}</p><h3>Review the information before deciding</h3><p>${guide.decide}</p>`];
}
