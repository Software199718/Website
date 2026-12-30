"use client";

import Link from "next/link";

const guidance = {
  about: {
    title: "What to expect from a valuation",
    first: "Start with a branch visit so the team can examine the pieces you are considering selling. Bring the items together and point out any stones, clasps or other parts that may affect the amount of gold. You can ask how the team measures weight and checks the purity of each piece.",
    second: "Review the weight, purity and offer before deciding. If you are comparing offers, ask each buyer which rate they used and how they account for non-gold parts. Keep the valuation details so you can compare the same item on the same basis.",
    third: "If your gold is still with a lender, ask about pledged-gold assistance before arranging a valuation. For gold already in your possession, you can visit a branch or ask whether the team covers your area for an at-home evaluation. In either case, ask how the offer was calculated before making your decision.",
    href: "/how-it-works", label: "See how gold testing works",
    next: ["/branches", "View branch addresses and hours"],
  },
  locator: {
    title: "Find a gold buyer near you",
    first: "Search using your area, city or PIN code, then open the branch page for the full address and directions. Check the hours shown for the specific branch before leaving, especially around holidays. If two branches have similar names, confirm the locality and city on the branch page.",
    second: "Bring the gold you want to have valued and check the document list before you travel. If your original bill is missing or the gold is still pledged to a lender, call first so the team can explain what applies to your visit.",
    href: "/documents", label: "Check which documents to bring",
    third: "If your search shows several nearby branches, compare their full addresses and directions before choosing. Check whether you are looking at a Bengaluru, Chennai or Hosur location. If you cannot travel easily, ask about doorstep valuation and confirm that your area is covered before making plans.",
    next: ["/branches", "Compare branch addresses and opening hours"],
  },
  contact: {
    title: "What to include in your enquiry",
    first: "Choose the service that matches your enquiry and add your area so the team can help you find a branch or confirm whether doorstep valuation is available. An approximate weight is helpful if you already know it. You can submit the form without weighing the jewellery yourself.",
    second: "If you are travelling to a branch, open its listing for directions and the hours for that location. For a pledged-gold enquiry, have the lender name and the latest payoff information available when you speak with the team.",
    href: "/branches#branch-map", label: "Find a branch near you",
  },
  rate: {
    title: "How today’s gold rate relates to your selling price",
    first: "For an estimate on 22 carat jewellery marked 916, start with the 22K rate and check when it was updated. Use the matching rate or purity setting for 18K jewellery or 24K items. To compare a gold exchange with a sale, ask for the exchange credit and the final amount you would receive from an outright sale.",
    second: "The rate and calculator provide an estimate. A branch valuation uses the measured gold weight and tested purity of the item. If jewellery contains stones or non-gold parts, its total weight can be higher than the weight used for the offer.",
    third: "If you are comparing what gold costs today with what a buyer may pay, check whether the quoted rate is for buying new jewellery or selling existing gold. A retail quote may include making charges and tax. For a resale estimate, match the karat and unit first: multiply the matching per-gram rate by 10 for a 10-gram metal estimate. For jewellery, use the eligible gold weight after the buyer accounts for stones and fittings.",
    href: "/gold-rate-calculation", label: "Estimate how much your gold could sell for",
    next: ["/how-it-works", "See how a branch checks gold purity"],
  },
  calculator: {
    title: "How much could you get for selling your gold?",
    first: "Choose grams or pavan / savaran in the weight-unit menu, then enter the weight and select the closest known purity. One pavan is 8 grams, so 1.5 pavan equals 12 grams. If you have items of different purities, calculate each group separately and add the estimates. A hallmark can help you select a starting purity if you have not had the item tested.",
    second: "Use the gold weight where you know it. If you only know the total weight including stones, the estimate may differ from the branch offer. Check the published rate status and use the estimate to prepare for a physical valuation.",
    third: "For example, if you have two 22K items weighing 6 grams and 4 grams, you can enter 10 grams once. If one item is 18K, enter each weight separately with its own purity. If the calculator shows a demo rate, check the published rate before using that estimate to compare offers.",
    href: "/gold-rate", label: "Check the published gold rates",
    next: ["/how-it-works", "See how branches weigh and test gold"],
  },
  testing: {
    title: "What to review before accepting an offer",
    first: "Ask to see the measured weight and the purity reading for each piece. If the item has stones or non-gold fittings, ask which weight the team used for the valuation. If pieces have different purity readings, ask for a breakdown by item before comparing the total.",
    second: "Check how the team applied the gold buying rate and ask which payment method is available before you decide. Bring the documents for your transaction so the branch can explain the steps if you choose to proceed.",
    third: "A hallmark can give you a starting point for estimating purity. If the reading differs from the hallmark, ask the evaluator to show you which part was tested. For a chain with a detachable pendant, for example, ask whether the two pieces should be weighed and tested separately. For a ring with a stone, ask how the stone was accounted for in the weight shown on the offer. Write down the weight, karat and rate used for each piece if you want to compare offers later.",
    href: "/documents", label: "Check the document list",
  },
  branches: {
    title: "Plan your gold valuation visit",
    first: "Choose Bengaluru, Chennai or Hosur in the directory, then open the listing for the neighbourhood you plan to visit. Save the full address and use the directions button for that branch. A locality name by itself may lead to a different part of the city.",
    second: "Check the opening hours on the branch listing and call ahead if you are travelling on a holiday or if you need to discuss pledged gold. If you hold the jewellery, bring the pieces you want evaluated and check the document list before setting out. Tell the team if you want separate offers for different items.",
    third: "If you are comparing two branches for convenience, check the route as well as the distance. Choose the location you can reach during opening hours. The gold rate on the website can help you prepare an estimate before you go. The branch can then explain which weight, tested purity and rate it uses for your offer.",
    href: "/branches#branch-map", label: "Search branches by postcode or area",
    next: ["/documents", "Check which documents to bring"],
  },
  services: {
    title: "Which gold valuation service should you choose?",
    first: "Choose Sell Gold if you have the jewellery and want to understand its resale value. A branch can weigh and test the pieces and explain the offer. If you prefer to have the initial evaluation at home, check whether doorstep valuation is available in your area.",
    second: "Choose pledged-gold assistance if a bank or lender still holds the jewellery. Ask your lender for the current payoff amount and release requirements before booking. The lender’s process and the eligibility for assistance determine what happens next.",
    third: "Before you book, tell us whether the pieces are with you or held by a lender, which locality you are in, and whether you prefer a branch or home visit. If you already have a quote, ask what weight and purity it uses, and whether it accounts for stones or fittings. This gives you a way to compare the actual payable amount across offers.",
    href: "/services/release-pledged-gold", label: "Review pledged-gold release requirements",
    next: ["/gold-rate-calculation", "Estimate the value of gold you hold"],
  },
};

const visitExamples = {
  about: ["Suppose a customer brings a necklace, two rings and a broken chain. The request may be for the value of the chain only, or for individual figures so the customer can decide which pieces to keep. Ask for separate weights and purity readings before comparing the amounts. If a necklace has decorative stones, request an explanation of the eligible gold weight before considering a sale.", "Every visit starts with the customer’s own choice about which item to assess. If the jewellery is shared within a family, discuss who owns the pieces before making arrangements and check the documents needed for that transaction. The offer can then be considered alongside the family’s own plans, including whether they wish to keep particular items.", "Check the published branch address, contact details and opening hours before travelling. The site’s gold calculator is designed to help you prepare a rough figure for a discussion. You can use a matching karat rate and known weight, then ask the evaluator to explain any difference between that estimate and the actual valuation."],
  locator: ["If you are starting near Jalahalli, search the branch locator using your own area or PIN code and check the head office address on Ramachandrapura Main Road. If you are closer to Attiguppe, open the Vijayanagar listing and compare the directions from your present location. For South Bengaluru, check the listings for Jayanagar and Bommanahalli before choosing a route.", "For a visit from outside the city, save the exact branch address rather than only the locality. Check the opening hours for your chosen location and allow time for the valuation and verification discussion. Call if you need help finding the entrance or if you have an appointment enquiry for an item held by a lender."],
  contact: ["An enquiry about a chain or ring already in your possession can identify the item and your preferred branch. If you have a quote that you would like to discuss, keep the weight, purity and rate available. The team can use those details to understand your question before advising on a visit. For a doorstep enquiry, share your PIN code and preferred time. Wait for confirmation of the arrangements before planning the evaluation."],
  testing: ["For example, a ring with a gross weight of 7 grams may include a stone. If the eligible weight after assessment is 5 grams, ask to see how the difference was established. If the measured purity is 22K, use the matching rate to understand the calculation. The same gross weight by itself cannot tell you what the offer will be.", "When several ornaments are being assessed, keep an item list and note the details as each piece is discussed. If you have two similar bracelets, label them by their design so the figures remain associated with the correct bracelet. Ask about any difference between the stamped grade and the tested grade, and check the final payable total and payment arrangements before agreeing to a transaction."],
  branches: ["In Bengaluru, the Jalahalli head office and T. Dasarahalli listings are useful starting points for customers in the north-west of the city. For customers nearer Attiguppe, compare Vijayanagar with Kengeri. If you are in the south, check Jayanagar or Bommanahalli, and use the Malleswaram listing for directions in that area. Each branch has its own address and map link. The T. Nagar listing covers our Chennai location and the Taluk Office Road listing covers Hosur. Check the route from your own location before choosing. Before your visit, note any time-sensitive requirements, such as collecting pledged jewellery from a lender. If your gold is already at home, decide which items you want assessed and check the document guide. For customers who want to compare more than one location, save the individual branch links and contact the team to confirm the opening hours. If your visit involves a family jewellery set, note which items are to be assessed and which pieces are intended for keeping. If you are comparing a valuation with an old purchase bill, bring the record with the relevant item. At the branch, ask how the measured eligible weight and tested grade relate to the published gold buying reference rate. Customers who are considering an at-home assessment can discuss availability using their locality or PIN code before arranging travel."],
  services: ["A practical example is a customer with a broken chain at home and a bangle still held by a lender. The chain can be discussed as a regular gold valuation enquiry. For the bangle, first obtain the lender’s current closure amount and the details of how the jewellery will be released. The team can then discuss the relevant pledged-gold assistance process. The two items may require different arrangements.", "When booking an appointment, tell the team the area you will travel from, whether the gold is already in your possession, and which documents you have. If you request an at-home assessment, confirm availability using your PIN code. If you visit a branch, use its specific address and opening hours. You can ask for a valuation before deciding whether to proceed with a sale."],
};

export default function VisitGuidance({ topic }) {
  const { title, first, second, third, href, label, next } = guidance[topic];
  return <section className="section">
    <div className="container">
      <h2>{title}</h2>
      <p>{first}</p>
      <p>{second}</p>
      {third && <p>{third}</p>}
      {visitExamples[topic]?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <p><Link href={href}>{label} →</Link></p>
      {next && <p><Link href={next[0]}>{next[1]} →</Link></p>}
    </div>
  </section>;
}
