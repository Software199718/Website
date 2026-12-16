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
    next: ["/branches?city=Bangalore", "Plan your Bengaluru gold-selling visit"],
  },
  contact: {
    title: "What to include in your enquiry",
    first: "Choose the service that matches your enquiry and add your area so the team can help you find a branch or confirm whether doorstep valuation is available. An approximate weight is helpful if you already know it. You can submit the form without weighing the jewellery yourself.",
    second: "If you are travelling to a branch, open its listing for directions and the hours for that location. For a pledged-gold enquiry, have the lender name and the latest payoff information available when you speak with the team.",
    href: "/branch-locator", label: "Find a branch near you",
  },
  rate: {
    title: "How today’s gold rate relates to your selling price",
    first: "For an estimate on 22 carat jewellery marked 916, start with the 22K rate and check when it was updated. Use the matching rate or purity setting for 18K jewellery or 24K items. To compare a gold exchange with a sale, ask for the exchange credit and the final amount you would receive from an outright sale.",
    second: "The rate and calculator provide an estimate. A branch valuation uses the measured gold weight and tested purity of the item. If jewellery contains stones or non-gold parts, its total weight can be higher than the weight used for the offer.",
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
  services: {
    title: "Which gold valuation service should you choose?",
    first: "Choose Sell Gold if you have the jewellery and want to understand its resale value. A branch can weigh and test the pieces and explain the offer. If you prefer to have the initial evaluation at home, check whether doorstep valuation is available in your area.",
    second: "Choose pledged-gold assistance if a bank or lender still holds the jewellery. Ask your lender for the current payoff amount and release requirements before booking. The lender’s process and the eligibility for assistance determine what happens next.",
    href: "/services/release-pledged-gold", label: "Review pledged-gold release requirements",
  },
};

export default function VisitGuidance({ topic }) {
  const { title, first, second, third, href, label, next } = guidance[topic];
  return <section className="section">
    <div className="container">
      <h2>{title}</h2>
      <p>{first}</p>
      <p>{second}</p>
      {third && <p>{third}</p>}
      <p><Link href={href}>{label} →</Link></p>
      {next && <p><Link href={next[0]}>{next[1]} →</Link></p>}
    </div>
  </section>;
}
