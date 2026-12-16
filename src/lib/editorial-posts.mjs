function article({ keywords, sections, ...post }) {
  return {
    ...post,
    status: "published",
    publishedAt: "2026-12-16",
    source: { keywords: keywords.map(keyword => ({ keyword })) },
    headings: sections.map(([id, title]) => ({ id, title })),
    html: sections.map(([id, title, body]) => `<h2 id="${id}">${title}</h2>${body}`).join("\n"),
  };
}

export const editorialPosts = [
  article({
    id: 20038,
    slug: "sell-gold-to-fund-business-equipment",
    title: "Selling Gold to Fund Small Business Equipment",
    seoTitle: "Sell Gold to Fund Small Business Equipment | Aryan",
    category: "Gold selling stories",
    description: "See how selling unused gold jewellery could cover part of a small business equipment purchase. Check the quote, payment timing and remaining cost.",
    excerpt: "A gold sale can help pay for equipment you need for a small business. In this illustrative story, Meera compares the cost of a sewing machine with two jewellery offers and works out the amount still to cover.",
    readMinutes: 2,
    image: "/journal-pexels/sell-gold-to-fund-business-equipment.webp",
    imageAlt: "A tailor’s workshop with spools of thread",
    imageCreditUrl: "https://www.pexels.com/photo/interior-of-a-tailor-shop-with-spools-of-thread-37285215/",
    keywords: ["sell gold for business funds", "raise money for business equipment", "sell old gold jewellery"],
    sections: [
      ["price-the-machine", "Work out the equipment cost and the gap", `
        <p>Meera already takes alteration orders at home. She has an equipment quote of ₹32,000 and has set aside ₹20,000, leaving ₹12,000 to cover. The shop has listed the delivery charge separately, so she includes that amount when she works out how much she still needs.</p>`],
      ["choose-which-jewellery-to-sell", "She asks for separate offers", `
        <p>Meera wants to keep a family necklace. She brings two pieces she rarely wears for an <a href="/services/sell-gold">in-person gold valuation</a> and checks the weight and purity on each offer. In this example, she accepts a combined ₹10,000 for those two pieces. That covers part of the machine’s price, and she still has ₹2,000 plus delivery to fund.</p>`],
      ["ask-about-the-payment", "What she checks before placing the order", `
        <p>She confirms when the gold payment will arrive and asks the equipment seller when the quote expires. The example amounts illustrate her budget. To estimate your own jewellery’s metal value, start with the <a href="/gold-rate-calculation">Aryan gold calculator</a>, then confirm the offer after testing. If you are selling several pieces, use the <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">itemised gold quote checklist</a> to track what each item contributes.</p>`],
    ],
  }),
  article({
    id: 20039,
    slug: "sell-gold-to-cover-part-of-medical-expenses",
    title: "Selling Gold to Help Cover Medical Expenses",
    seoTitle: "Sell Gold to Help Cover Medical Expenses | Aryan",
    category: "Gold selling stories",
    description: "See how a gold sale could contribute toward part of a hospital bill. Confirm the balance, get an in-person quote and check when payment is available.",
    excerpt: "Selling gold can contribute to a hospital bill once the owner has an item valued and confirms the amount and timing of the offer. Sanjay’s family uses one piece of unused jewellery in this illustrative example.",
    readMinutes: 2,
    image: "/journal-pexels/sell-gold-to-cover-part-of-medical-expenses.webp",
    imageAlt: "Stethoscope and notebook on a desk",
    imageCreditUrl: "https://www.pexels.com/photo/stethoscope-and-notebook-on-desk-5407238/",
    keywords: ["sell gold for medical expenses", "raise money for hospital bills using gold", "sell gold for money"],
    sections: [
      ["confirm-the-balance", "Confirm the hospital bill and payment deadline", `
        <p>Sanjay asks which charges are due, which amounts are still estimates and when the hospital needs payment. His family has a confirmed balance of ₹28,000 in this example. They organise the rest of the payment separately while a family member checks what one piece of unused jewellery might sell for.</p>`],
      ["get-an-in-person-quote", "One piece is valued at the branch", `
        <p>The owner uses the <a href="/branch-locator">branch locator</a> and takes the item and the available purchase records to an <a href="/services/sell-gold">in-person gold valuation</a>. She reviews the weight, purity and amount payable. An illustrative offer of ₹11,000 would contribute to the bill, leaving ₹17,000 to cover from the arrangements already made.</p>`],
      ["confirm-when-funds-are-available", "They check the payment timing before relying on it", `
        <p>They confirm which payment method applies and when the funds would be available. A valuation appointment is separate from the hospital’s payment schedule. Check <a href="/documents">what to bring to a valuation</a> or read the <a href="/blogs/sell-gold-payment-and-transaction-record">payment and transaction checklist</a>.</p>`],
    ],
  }),
  article({
    id: 20040,
    slug: "sell-gold-for-education-fees",
    title: "Selling Gold to Help Pay College Admission Fees",
    seoTitle: "Sell Gold for College Admission and Education Fees | Aryan",
    category: "Gold selling stories",
    description: "Follow a worked example of putting gold-sale proceeds toward college admission. Compare the amount due and the sale quote, and track later instalments.",
    excerpt: "Gold-sale proceeds can go toward a college admission fee or another education expense. This illustrative story shows how Asha’s family compares an itemised offer with the amount due and budgets for later instalments.",
    readMinutes: 2,
    image: "/journal-pexels/sell-gold-for-education-fees.webp",
    imageAlt: "Calculator and notebook on a study desk",
    imageCreditUrl: "https://www.pexels.com/photo/calculator-and-notebook-on-study-desk-36488453/",
    keywords: ["sell gold for education fees", "gold sale for college admission", "raise money for education with gold"],
    sections: [
      ["split-the-fee-schedule", "Separate the admission fee from later instalments", `
        <p>Asha’s fee notice lists a ₹24,000 admission payment and separate dates for later instalments. Her family has ₹15,000 saved for admission, so the immediate gap is ₹9,000. They note books and travel separately so paying the initial amount does not obscure the costs that follow.</p>`],
      ["evaluate-one-piece", "They ask for a quote on one item", `
        <p>The jewellery owner takes one item she is willing to part with. She asks what weight and purity were used and compares a written buying offer with the admission deadline. In this example, a sale paying ₹7,000 leaves ₹2,000 of the admission payment to cover from other savings.</p>`],
      ["use-the-actual-receipt", "They keep the sale and admission records separate", `
        <p>The family records the actual sale proceeds and checks the school’s payment instructions directly. If you want to see what a piece might be worth, check the <a href="/gold-rate">published rates</a> or use the <a href="/gold-rate-calculation">gold calculator</a>. An <a href="/services/sell-gold">in-person gold valuation</a> establishes the weight and purity used for the final offer.</p>`],
    ],
  }),
  article({
    id: 20041,
    slug: "sell-gold-to-build-home-deposit",
    title: "Selling Gold to Build Savings for a Home Deposit",
    seoTitle: "Sell Gold to Build a Home Deposit | Aryan Gold Buyers",
    category: "Gold selling stories",
    description: "See how proceeds from selling selected jewellery could add to home deposit savings. Compare the offer and calculate how much you still need to save.",
    excerpt: "Selling selected jewellery can add to a home deposit or down payment fund. In this illustrative story, Kavya and Arun compare the final amount they receive with their savings goal and recalculate the gap.",
    readMinutes: 2,
    image: "/journal-pexels/sell-gold-to-build-home-deposit.webp",
    imageAlt: "A miniature house and keys on a table",
    imageCreditUrl: "https://www.pexels.com/photo/wooden-house-moder-keys-and-contract-on-table-12955837/",
    keywords: ["sell gold for home deposit", "gold sale for dream home", "raise money for home using gold"],
    sections: [
      ["decide-how-much-to-set-aside", "Set a target for the home down payment", `
        <p>Kavya and Arun want to add ₹50,000 to the savings they have set aside for a home. They record the amount separately from their budget for moving and setting up the home, since those expenses have their own dates and estimates.</p>`],
      ["compare-the-items", "They decide what they are willing to sell", `
        <p>They keep the pieces they want to pass down and ask for itemised quotes on the rest. In this example, the two pieces they sell produce ₹32,000, leaving ₹18,000 still to save toward the target. The couple records the amount once payment is received. The story’s figures are examples, while real offers vary with weight, purity and the rate applied.</p>`],
      ["check-the-quote-before-committing", "They confirm the offer before updating the budget", `
        <p>They ask when payment will arrive and keep the transaction record with their savings notes. To prepare for an assessment, see <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">how to compare itemised gold offers</a> and <a href="/branch-locator">find an Aryan Gold Buyers branch</a>. Check the <a href="/services/sell-gold">gold selling process</a> for details on what to bring.</p>`],
    ],
  }),
  article({
    id: 20029,
    slug: "sell-gold-near-bommanahalli",
    title: "Selling Old Gold Near Bommanahalli? Where to Go on Hosur Road",
    seoTitle: "Gold Buyers Near Bommanahalli, Hosur Road | Aryan",
    category: "Branch visit guides",
    description: "Find Aryan Gold Buyers in DS Complex near the Bommanahalli bus stop. Check the address and what to bring for a valuation.",
    excerpt: "For an old-gold valuation near Popular Colony and the Bommanahalli bus stop, look for Aryan Gold Buyers at DS Complex, 483 Hosur Road, Bengaluru 560068.",
    readMinutes: 2,
    image: "/api/branch-images/AGBPL004-a19bee25-7f0b-4f44-b6ff-b45452a1361f.webp",
    imageAlt: "Aryan Gold Buyers branch in Bommanahalli",
    keywords: ["gold buyers near Bommanahalli", "sell gold Bommanahalli", "gold valuation near Hosur Road Bengaluru"],
    sections: [
      ["find-ds-complex", "Find DS Complex near the Bommanahalli bus stop", `
        <p>Use DS Complex, 483 Hosur Road, Popular Colony, as your destination. The branch is listed near the Bommanahalli bus stop. Check the <a href="/branches/karnataka/bengaluru/bommanahalli#branch-map">Bommanahalli map, hours and directions</a> before leaving. If you search by “Hosur Road,” add “Bommanahalli 560068” to distinguish it from the separate branch in Hosur town.</p>`],
      ["prepare-a-mixed-lot", "Prepare a mixed lot before the visit", `
        <p>If you are carrying a chain, a ring and broken pieces, keep the pieces grouped with any bills you have for them. Ask for individual figures if you are considering selling only part of the lot. That lets you compare the weight and tested purity for each piece before deciding.</p>`],
      ["before-you-travel", "Check what the branch needs before you travel", `
        <p>Read the <a href="/documents">documents checklist</a>, especially if an old purchase bill is missing. If Bommanahalli is inconvenient from your starting point, compare locations in the <a href="/branch-locator">branch locator</a> by PIN code.</p>
        <p>For documents and quote comparisons across the city, use <a href="/blogs/sell-gold-in-bangalore">the Bengaluru gold-selling checklist</a>.</p>`],
    ],
  }),
  article({
    id: 20031,
    slug: "sell-gold-near-jayanagar-8th-block",
    title: "Where to Sell Old Gold Near Jayanagar 8th Block",
    seoTitle: "Gold Buyers Near Jayanagar 8th Block | Aryan",
    category: "Branch visit guides",
    description: "Find Aryan Gold Buyers on 45th Cross in Jayanagar 8th Block. Check the branch hours and prepare for an itemised gold valuation.",
    excerpt: "Aryan Gold Buyers’ Jayanagar branch is at No. 480/17, 45th Cross, 8th Block, Bengaluru 560070. Use the block and cross number when planning a visit.",
    readMinutes: 2,
    image: "/api/branch-images/AGBPL002-b229e484-2ea4-407c-8ebf-4b8d50789468.webp",
    imageAlt: "Aryan Gold Buyers branch in Jayanagar",
    keywords: ["gold buyers near Jayanagar 8th Block", "sell gold Jayanagar", "gold valuation near 45th Cross Jayanagar"],
    sections: [
      ["locate-45th-cross", "Use 45th Cross and 8th Block together", `
        <p>Enter Jayanagar 8th Block and PIN 560070 in your map app. The address is No. 480/17, 45th Cross. The branch lists Monday through Saturday, 9:30 AM to 6:00 PM, with Sunday closed. Check the <a href="/branches/karnataka/bengaluru/jayanagar#branch-map">Jayanagar map and hours</a> for the precise destination and any changes.</p>`],
      ["prepare-the-items", "Separate items if you only want to sell part of a set", `
        <p>Set aside the earrings or pendant you want to retain before the visit. Ask which pieces were measured, what purity was recorded and which pieces the final offer covers. Bringing the purchase record helps the team match its description to the jewellery you show.</p>`],
      ["compare-a-second-quote", "Take the item details with you if you compare quotes", `
        <p>Record the date, price per gram, eligible weight and final offer for the same pieces. The <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">itemised quote guide</a> shows how to compare the figures. Check <a href="/services/sell-gold">what happens at an Aryan valuation</a> before you visit.</p>`],
    ],
  }),
  article({
    id: 20032,
    slug: "sell-gold-near-kengeri-ring-road",
    title: "Gold Buyers Near Kengeri Ring Road: A Gold Valuation Visit Guide",
    seoTitle: "Gold Buyers Near Kengeri Ring Road | Aryan",
    category: "Branch visit guides",
    description: "Plan a gold valuation at Aryan Gold Buyers on Kengeri Ring Road. Find No. 34 and 35 on 80 Feet Road and check branch hours.",
    excerpt: "The Kengeri Aryan Gold Buyers branch is on the ground floor at No. 34 and 35, 80 Feet Road, Kengeri Ring Road, Bengaluru 560060.",
    readMinutes: 2,
    image: "/api/branch-images/AGBPL006-bf0d2586-e635-4515-b775-7dd832b55c09.webp",
    imageAlt: "Aryan Gold Buyers branch in Kengeri",
    keywords: ["gold buyers near Kengeri Ring Road", "sell gold Kengeri", "gold valuation near Kengeri 80 Feet Road"],
    sections: [
      ["locate-80-feet-road", "Use 80 Feet Road and the branch’s ground-floor address", `
        <p>Use No. 34 and 35, Kengeri Ring Road, when checking directions. The branch is on the ground floor and the PIN is 560060. The <a href="/branches/karnataka/bengaluru/kengeri#branch-map">Kengeri branch map and hours</a> show the pin and visit details.</p>`],
      ["check-a-recorded-weight", "Check the numbers on older jewellery records", `
        <p>If you bring an older bill, keep the original unit visible. If an item weighs 2 pavan on its receipt, that is 16 g in the Aryan calculator. If a receipt only shows the weight of a set, ask the evaluator to give you separate figures for the pieces you actually want to sell. See the <a href="/blogs/gold-weight-conversion-chart">gold weight conversion chart</a> for other units.</p>`],
      ["ask-about-another-option", "Check coverage if a branch visit is difficult", `
        <p>Keep your area and PIN code handy if you want to ask about <a href="/services/doorstep-valuation">doorstep valuation</a>. The team confirms coverage and the time before arranging a visit. If you prefer the branch, call ahead to confirm any questions about access or documents.</p>`],
    ],
  }),
  article({
    id: 20033,
    slug: "sell-gold-near-malleswaram-cet-cell",
    title: "Selling Gold Near Malleswaram 18th Cross? Find the Branch Opposite CET Cell",
    seoTitle: "Gold Buyers Near Malleswaram CET Cell | Aryan",
    category: "Branch visit guides",
    description: "Find the Aryan Malleswaram branch at Samruddhi on 18th Cross Road, opposite CET Cell, and check what to bring.",
    excerpt: "The Malleswaram branch is at Samruddhi, 1/2, No. B, first floor, 18th Cross Road, opposite CET Cell, Bengaluru 560003.",
    readMinutes: 2,
    image: "/api/branch-images/AGBPL001-2268923c-78ca-4b40-8fbd-a2a22cbc0d07.webp",
    imageAlt: "Aryan Gold Buyers branch in Malleswaram",
    keywords: ["gold buyers near Malleswaram CET Cell", "sell gold Malleshwaram", "gold buyers Malleswaram 18th Cross"],
    sections: [
      ["find-samruddhi", "Find Samruddhi on 18th Cross Road", `
        <p>Search for Samruddhi, 18th Cross, opposite CET Cell. The office is on the first floor. Use the <a href="/branches/karnataka/bengaluru/malleswaram#branch-map">Malleswaram map and hours</a> for the exact pin. If you need information about access to the first floor, confirm it by phone before leaving.</p>`],
      ["heirloom-without-invoice", "Bring the details you have for older jewellery", `
        <p>If the item is an heirloom or has been repaired, write down what you know about the piece and any parts that were replaced. If you cannot find the original receipt, ask the team whether it can evaluate the item with the records available. The <a href="/blogs/old-gold-missing-invoice-visit-checklist">missing-invoice visit checklist</a> explains which details to have ready.</p>`],
      ["ask-how-the-piece-was-assessed", "Ask how the piece was assessed", `
        <p>If a necklace has a detachable pendant or a newer clasp, show the evaluator where the change was made. Ask which parts were tested and which weight was used. Review <a href="/how-it-works">Aryan’s valuation steps</a> if this is your first visit.</p>
        <p>If you are comparing locations across Bengaluru, use <a href="/blogs/sell-gold-in-bangalore">the Bengaluru branch visit guide</a>.</p>`],
    ],
  }),
  article({
    id: 20034,
    slug: "sell-gold-near-t-dasarahalli-tumkur-road",
    title: "Gold Valuation Near T. Dasarahalli and Tumkur Road",
    seoTitle: "Gold Buyers Near T. Dasarahalli, Tumkur Road | Aryan",
    category: "Branch visit guides",
    description: "Find Aryan Gold Buyers at DRLS Plaza on Tumkur Road, T. Dasarahalli, and check which branch suits your journey.",
    excerpt: "For a gold valuation near Tumkur Road in T. Dasarahalli, look for Aryan Gold Buyers at No. 3, DRLS Plaza, Bengaluru 560057.",
    readMinutes: 2,
    image: "/api/branch-images/AGBPL005-f7c1a122-5cf4-4e73-8545-50225a392983.webp",
    imageAlt: "Aryan Gold Buyers branch in T. Dasarahalli",
    keywords: ["gold buyers near T Dasarahalli", "sell gold near Tumkur Road", "gold valuation near DRLS Plaza"],
    sections: [
      ["use-the-drls-plaza-pin", "Use DRLS Plaza as the Tumkur Road destination", `
        <p>Look for No. 3, DRLS Plaza, Dasarahalli Village, PIN 560057. Use the <a href="/branches/karnataka/bengaluru/t-dasarahalli#branch-map">T. Dasarahalli map and branch hours</a> instead of choosing a pin by the name “Dasarahalli” alone. If your appointment says head office, check the <a href="/branches/karnataka/bengaluru/head-office">Jalahalli address</a> for that different location.</p>`],
      ["keep-coins-with-records", "Keep any coin or bar with its matching records", `
        <p>If you are bringing a coin or small bar, carry any original pack and the matching invoice. Ask before opening a sealed pack. Give the team the item’s marked weight, fineness and maker when you call so it can tell you what to bring for that specific item.</p>`],
      ["compare-the-applied-rate", "Check the rate unit on an offer", `
        <p>If your reference is per 10 g and your offer is per gram, put the two rates in the same units before comparing. See <a href="/blogs/one-gram-ten-gram-gold-selling-rate">how to read per-gram and per-10-gram prices</a> and ask the evaluator which grade and weight it used.</p>`],
    ],
  }),
  article({
    id: 20035,
    slug: "sell-gold-near-vijayanagar-attiguppe",
    title: "Where to Sell Gold Near Attiguppe, Vijayanagar",
    seoTitle: "Gold Buyers Near Attiguppe, Vijayanagar | Aryan",
    category: "Branch visit guides",
    description: "Find Aryan Gold Buyers near Attiguppe 2nd Main Road in Vijayanagar. Confirm its ground-floor address, Saturday hours and valuation process.",
    excerpt: "Aryan Gold Buyers’ Vijayanagar branch is at Shop No. 3, ground floor, No. 8/14A, 2nd Main Road, Attiguppe, Bengaluru 560040.",
    readMinutes: 2,
    image: "/api/branch-images/AGBPL003-544b1b38-4281-4587-8234-c1e827dbfada.webp",
    imageAlt: "Aryan Gold Buyers branch in Vijayanagar",
    keywords: ["gold buyers near Attiguppe", "sell gold Vijayanagar", "old gold buyers near Attiguppe 2nd Main Road"],
    sections: [
      ["find-shop-three", "Look for Shop No. 3 on Attiguppe 2nd Main Road", `
        <p>Use No. 8/14A, 2nd Main Road and PIN 560040 when checking your route. The branch is on the ground floor. The <a href="/branches/karnataka/bengaluru/vijayanagar#branch-map">Vijayanagar map and hours</a> list Monday through Saturday, 9:30 AM to 6:00 PM, with Sunday closed.</p>`],
      ["plan-a-saturday-visit", "Check the rate date before a Saturday visit", `
        <p>Branch opening hours and benchmark publication follow separate schedules. If you check a reference rate before travelling on Saturday, look at the published date and ask which buying rate applies during your visit. See the <a href="/blogs/gold-rate-weekends-bank-holidays">weekend and holiday rate guide</a>.</p>`],
      ["choose-what-to-sell", "Choose which pieces you want to have quoted", `
        <p>If you are undecided about selling a full set, ask for separate amounts for each piece. Review which items are included, how they were weighed and the final payment amount. Check <a href="/documents">which documents to bring</a> before you travel.</p>
        <p>For more on preparing for a valuation in the city, read <a href="/blogs/sell-gold-in-bangalore">the Bengaluru selling guide</a>.</p>`],
    ],
  }),
  article({
    id: 20036,
    slug: "sell-gold-near-duraisamy-road-t-nagar",
    title: "Gold Buyers Near Duraisamy Road, T. Nagar: Find the Second-Floor Branch",
    seoTitle: "Gold Buyers Near Duraisamy Road, T. Nagar | Aryan",
    category: "Branch visit guides",
    description: "Find the Aryan Gold Buyers office at No. 31/16, second floor, Duraisamy Road, and check what to bring for a T. Nagar valuation.",
    excerpt: "Aryan Gold Buyers’ T. Nagar branch is on the second floor of No. 31/16, Duraisamy Road, Chennai 600017. Check the precise address and entrance before travelling.",
    readMinutes: 2,
    image: "/api/branch-images/AGBPL007-ce0a40fd-4f92-440e-8c2d-a117d8d25719.webp",
    imageAlt: "Aryan Gold Buyers branch in T. Nagar",
    keywords: ["gold buyers near Duraisamy Road", "gold valuation T Nagar Chennai", "old gold buyers T Nagar 600017"],
    sections: [
      ["choose-the-correct-building", "Check the building number and second-floor address", `
        <p>Set your destination to No. 31/16, Duraisamy Road in T. Nagar. Use the <a href="/branches/tamil-nadu/chennai/t-nagar#branch-map">T. Nagar branch map and opening hours</a>. Call before travelling if you need help locating the entrance or want to check access to the second floor.</p>`],
      ["bring-the-actual-receipt", "Bring the original units from your receipt", `
        <p>If your receipt says pavan or savaran, keep that description when discussing your items with the evaluator. The conversion is 8 g per pavan. Ask the evaluator to show how the recorded weight compares with the weight used for the quote, especially if the jewellery contains stones.</p>`],
      ["prepare-your-visit", "Check your reference rate before the visit", `
        <p>Check the <a href="/gold-rate">published gold rates</a> and the timestamp, then ask the T. Nagar team which rate will apply at the visit. The <a href="/blogs/sell-gold-in-chennai">Chennai selling checklist</a> covers what to bring. If you have an invoice for several items and only intend to bring one, point out the matching line.</p>`],
    ],
  }),
  article({
    id: 20037,
    slug: "sell-gold-near-taluk-office-road-hosur",
    title: "Gold Buyers Near Taluk Office Road, Hosur: Opposite Vasanth & Co",
    seoTitle: "Gold Buyers Near Taluk Office Road, Hosur | Aryan",
    category: "Branch visit guides",
    description: "Find the Aryan Gold Buyers Hosur branch on Taluk Office Road, opposite Vasanth & Co, and check valuation visit details.",
    excerpt: "The Aryan Gold Buyers branch in Hosur is on Taluk Office Road, opposite Vasanth & Co, Hosur, Tamil Nadu 635109.",
    readMinutes: 2,
    image: "/api/branch-images/AGBPL008-53e95269-f7ef-4e49-b7a7-7bffe44929aa.webp",
    imageAlt: "Aryan Gold Buyers branch in Hosur",
    keywords: ["gold buyers near Taluk Office Road Hosur", "sell gold Hosur", "gold valuation near Vasanth and Co Hosur"],
    sections: [
      ["find-the-hosur-town-destination", "Use Taluk Office Road in Hosur town", `
        <p>Look for the address opposite Vasanth &amp; Co and check the <a href="/branches/tamil-nadu/hosur/hosur#branch-map">Hosur branch map and hours</a>. Use “Hosur 635109” in your search. The name “Hosur Road” by itself can take you toward Bengaluru, where Aryan has a separate Bommanahalli location.</p>`],
      ["sort-your-items", "Sort purchases from different jewellers before the visit", `
        <p>If your receipts use a mix of grams and pavan, keep each receipt with the correct piece and tell the evaluator what you intend to sell. Ask to see the weight and tested purity used for each quote. The <a href="/blogs/gold-weight-conversion-chart">weight conversion chart</a> can help you read the records in advance.</p>`],
      ["confirm-the-payment-details", "Confirm the final quote and payment arrangements", `
        <p>Ask for the final amount and how payment would be made. If you are taking time to consider an offer, ask how long the figures are valid. Read the <a href="/blogs/sell-gold-payment-and-transaction-record">payment and transaction checklist</a> before deciding.</p>`],
    ],
  }),
  article({
    id: 20017,
    slug: "sell-gold-in-bangalore",
    title: "Where to Sell Old Gold in Bangalore: A Branch Visit Guide",
    seoTitle: "Sell Old Gold in Bangalore: Branch Visit Guide | Aryan",
    category: "Selling gold",
    description: "Plan an old-gold valuation in Bengaluru. Choose a nearby branch, check what to bring and compare the figures on your quote.",
    excerpt: "To sell old gold in Bangalore, choose a branch by neighbourhood, confirm its opening hours and bring the pieces you want to have assessed. Request an itemised offer if you may sell only some of your gold.",
    readMinutes: 2,
    image: "/journal-pexels/sell-gold-in-bangalore.webp",
    imageAlt: "Jewellery display inside a shop",
    imageCreditUrl: "https://www.pexels.com/photo/dimly-lit-indoor-jewelry-store-with-display-29767167/",
    keywords: ["sell gold in Bangalore", "where to sell gold in Bangalore", "old gold buyers Bengaluru"],
    sections: [
      ["choose-the-branch", "Choose your branch by neighbourhood", `
        <p>Check the <a href="/branches?city=Bangalore">Bengaluru branch list</a> for the locality that suits you. For a visit to Jalahalli, open the head-office page and check the exact address. If you are travelling across the city, confirm the branch name in your appointment so you can use the matching map directions.</p>`],
      ["prepare-the-visit", "Bring the items and records you want reviewed", `
        <p>Bring the actual jewellery, coins or other eligible items. If a set includes something you plan to keep, point it out before the evaluation. Separate items with different invoices so the evaluator can match each record to the right piece. Review the <a href="/documents">Aryan documents checklist</a> and call ahead if the original bill is missing.</p>`],
      ["use-the-quote", "Check the quote before accepting it", `
        <p>Record the tested purity, weight used and buying rate for each item. Ask how stones or fittings were handled and confirm the final amount, payment method and timing. Read <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">how to compare itemised quotes</a> if you plan to get another valuation. If you cannot travel, check <a href="/services/doorstep-valuation">doorstep coverage</a> for your PIN code.</p>
        <p>If you are visiting Jayanagar, see <a href="/blogs/sell-gold-near-jayanagar-8th-block">the Jayanagar 8th Block visit guide</a>.</p>`],
    ],
  }),
  article({
    id: 20018,
    slug: "sell-gold-in-chennai",
    title: "How to Sell Old Gold in Chennai: A T. Nagar Visit Checklist",
    seoTitle: "Sell Old Gold in Chennai: T. Nagar Checklist | Aryan",
    category: "Selling gold",
    description: "Prepare for an old-gold valuation at Aryan Gold Buyers in T. Nagar. Check directions, documents and jewellery weights in grams or pavan.",
    excerpt: "For an Aryan Gold Buyers valuation in Chennai, check the T. Nagar branch directions, confirm what documents to bring and keep any weight written in pavan with its original receipt.",
    readMinutes: 2,
    image: "/journal-pexels/sell-gold-in-chennai.webp",
    imageAlt: "Jewellery arranged in a shop display",
    imageCreditUrl: "https://www.pexels.com/photo/store-display-with-jewelry-18120192/",
    keywords: ["sell gold in Chennai", "old gold buyers Chennai", "sell gold in T Nagar"],
    sections: [
      ["before-travelling", "Check the T. Nagar address before you travel", `
        <p>Use the <a href="/branches/tamil-nadu/chennai/t-nagar">T. Nagar branch page</a> for hours and map directions to Duraisamy Road. The branch is on the second floor. Call ahead if you need directions to the entrance or want to check access before the visit.</p>`],
      ["read-the-invoice", "Keep pavan and gram weights separate", `
        <p>If your receipt lists the weight in pavan or savaran, keep the written unit with the piece. One pavan is 8 g in the Aryan calculator. For example, 2.5 pavan is 20 g. An invoice weight may include stones or other components, so compare it with the weight used during the actual valuation. See the <a href="/blogs/gold-weight-conversion-chart">gold weight conversion chart</a> before entering a number in the calculator.</p>`],
      ["review-by-item", "Review the offer item by item", `
        <p>Ask for a separate figure for any bracelet, necklace or part of a set you might want to keep. Compare the purity, eligible weight and buying rate used. Before agreeing to a sale, confirm the amount you will receive and which documents the branch needs. If you want a starting rate, check <a href="/gold-rate">Aryan’s published gold rates</a> and confirm the buying rate with T. Nagar.</p>
        <p>For directions near the T. Nagar branch, use <a href="/blogs/sell-gold-near-duraisamy-road-t-nagar">the Duraisamy Road visit guide</a>.</p>`],
    ],
  }),
  article({
    id: 20021,
    slug: "how-to-release-pledged-gold",
    title: "How to Release Pledged Gold From a Bank or NBFC",
    seoTitle: "How to Release Pledged Gold: Collection Checklist | Aryan",
    category: "Gold loans",
    description: "Check the loan closure amount, collect release documents and confirm which jewellery is returned before arranging a valuation.",
    excerpt: "Confirm the closure process directly with your bank or NBFC. Ask for the settlement amount, the required documents and the collection location, then check the returned items against the lender’s paperwork.",
    readMinutes: 3,
    image: "/journal-pexels/how-to-release-pledged-gold.webp",
    imageAlt: "Hand holding a pen over documents on a desk",
    imageCreditUrl: "https://www.pexels.com/photo/hand-with-pen-on-documents-on-desk-8441817/",
    keywords: ["how to release pledged gold", "gold loan closure jewellery collection", "release pledged gold"],
    sections: [
      ["confirm-the-collection-appointment", "Confirm the collection details with the lender", `
        <p>Ask which office holds the pledged jewellery and who must attend to collect it. Check the accepted payment channel and the date the lender uses to calculate the amount due. If two loans or pledge receipts are involved, ask the lender to identify which items are attached to each one. The <a href="/blogs/pledged-gold-lender-closure-quote-checklist">closure quote checklist</a> covers what to verify on the figures.</p>`],
      ["check-what-was-returned", "Check the items at collection", `
        <p>Compare the returned jewellery with the description in the pledge records. Ask the lender to explain any difference before you leave. Keep the settlement receipt and any closure or release confirmation together. If you intend to sell only one of several returned pieces, separate it from the items you are keeping.</p>`],
      ["plan-the-next-step", "Arrange a separate valuation if you want to sell", `
        <p>Loan settlement tells you what was due to the lender. Sale value depends on the tested purity, eligible weight and buying rate at a separate appraisal. If you need help arranging release before a valuation, contact the <a href="/services/release-pledged-gold">Aryan pledged-gold team</a> to discuss eligibility and the documents it can review.</p>`],
    ],
  }),
  article({
    id: 20022,
    slug: "gold-bormala",
    title: "What Is a Gold Bormala? Beads, Strand and Clasp Explained",
    seoTitle: "Gold Bormala Necklace: Meaning and Parts | Aryan",
    category: "Gold purity",
    description: "Identify a traditional bormala necklace and understand how its beads, string, fastener and repairs affect what to ask at a valuation.",
    excerpt: "A bormala is a traditional Maharashtrian bead necklace. Its name is associated with the bor, or jujube fruit, which the beads resemble. The name describes the design, while testing establishes the gold purity of the item.",
    readMinutes: 2,
    image: "/journal-pexels/gold-bormala.webp",
    imageAlt: "Black and gold beads on a necklace, shown for illustration",
    imageCreditUrl: "https://www.pexels.com/photo/close-up-of-a-necklace-with-black-and-gold-beads-9772653/",
    keywords: ["gold bormala", "bormala necklace meaning", "bor mala gold necklace"],
    sections: [
      ["recognise-the-ornament", "Recognise the ornament by its strand of beads", `
        <p>A bormala, also written as bormaal, is one of several bead ornaments named in Marathi jewellery traditions. Look at the shape and spacing of the beads and how the strand fastens. The design can vary from piece to piece, so the name alone gives no standard weight or purity. <a href="https://museumofmaterialmemory.com/chinch-peti-memory-a-world-i-inherited/">Museum of Material Memory’s account of Marathi jewellery</a></p>`],
      ["label-its-parts", "Identify the parts you want to ask about", `
        <p>Work from the clasp along the strand. Note any extender, pendant or bead that looks different from the rest. If the necklace has been restrung or a fastener replaced, tell the evaluator. Keep a repair receipt or photo of the original set if it helps explain which parts were changed.</p>`],
      ["prepare-for-a-valuation", "Take the whole piece for an assessment", `
        <p>Keep the beads and fastening together and avoid removing components before asking how they will be assessed. If you are deciding whether to sell the strand or keep part of it, read the <a href="/blogs/bormala-necklace-valuation-checklist">bormala valuation checklist</a> or see <a href="/how-it-works">how Aryan tests jewellery</a>.</p>`],
    ],
  }),
  article({
    id: 20023,
    slug: "gold-bormala-resale-value",
    title: "How to Estimate the Resale Value of a Gold Bormala",
    seoTitle: "Gold Bormala Resale Value: Weight and Rate Example | Aryan",
    category: "Gold purity",
    description: "Use eligible gold weight, tested purity and the matching rate to estimate a bormala’s value. Includes an illustrative calculation.",
    excerpt: "A bormala’s resale estimate uses the weight accepted as gold and the buying rate for its tested purity. The full necklace weight can include thread, a clasp or other materials.",
    readMinutes: 2,
    image: "/journal-pexels/gold-bormala-resale-value.webp",
    imageAlt: "Beaded necklace on a wooden surface, shown for illustration",
    imageCreditUrl: "https://www.pexels.com/photo/intricate-beaded-necklace-on-wooden-surface-36647219/",
    keywords: ["gold bormala resale value", "bormala gold price", "old bormala valuation"],
    sections: [
      ["record-two-weights", "Record the gross weight and the weight used in the quote", `
        <p>Start with the scale reading for the complete necklace. Ask the evaluator to explain which components were included in the quote and how anything excluded was accounted for. If the strand has a repaired clasp or replacement bead, ask whether it was tested separately.</p>`],
      ["use-the-matching-rate", "Use the rate that matches the tested grade", `
        <p>Suppose a necklace weighs 24 g in total and the evaluator uses an eligible 21 g of 22K gold. With an illustrative 22K rate of ₹9,000 per gram, the estimate before any other adjustments is ₹1,89,000. The 3 g difference is an example, not an allowance you should assume for your necklace. Check the <a href="/gold-rate">published rates</a> for a current starting point.</p>`],
      ["compare-only-the-same-pieces", "Compare quotes for the same parts of the necklace", `
        <p>One quote may cover the whole ornament while another excludes a pendant you plan to keep. Confirm the pieces, eligible weight, purity and final amount on both quotes. For help identifying the design, see <a href="/blogs/gold-bormala">what a gold bormala is</a>. To arrange an assessment, see <a href="/services/sell-gold">Aryan’s selling process</a>.</p>`],
    ],
  }),
  article({
    id: 20024,
    slug: "70-gram-gold-price-today",
    title: "70 Gram Gold Price Today: Check the Rate Before Estimating",
    seoTitle: "70 Gram Gold Price Today: Use the Published Rate | Aryan",
    category: "Gold weights",
    description: "Find the current per-gram rate for your purity and multiply it by 70 g. Check whether the weight is gold-only before relying on the estimate.",
    excerpt: "To estimate the current metal value of 70 g, multiply the published per-gram rate for your gold grade by 70. If 70 g is the full weight of stone-set jewellery, confirm the eligible gold weight first.",
    readMinutes: 2,
    image: "/journal-pexels/70-gram-gold-price-today.webp",
    imageAlt: "Gold-coloured coins on a white surface",
    imageCreditUrl: "https://www.pexels.com/photo/golden-coins-on-white-background-19673920/",
    keywords: ["70 gram gold price today", "70 gram gold rate today", "70 grams gold price in India"],
    sections: [
      ["find-todays-rate", "Start with a dated per-gram rate", `
        <p>Open the <a href="/gold-rate">Aryan Gold Buyers rates page</a>, read its latest update status and select the grade that applies to your gold. If the reference rate is listed per 10 g, multiply it by seven instead of by 70. If it is already per gram, multiply by 70.</p>`],
      ["check-the-weight-and-grade", "Confirm whether the 70 g is gold-only", `
        <p>For 70 g of a single tested grade, use the matching per-gram rate once. If the lot contains stones or several grades, total the eligible weights separately and use each corresponding rate. The <a href="/gold-rate-calculation">calculator</a> can help you do each estimate in grams or pavan.</p>`],
      ["review-the-actual-offer", "Review the branch’s measured figures", `
        <p>Before comparing offers, confirm the date, rate, tested purity and weight used. Ask for the amount payable after any adjustment is explained. If you want an example with numbers, see the <a href="/blogs/70-gram-gold-resale-estimate">worked 22K and 18K estimates</a>.</p>`],
    ],
  }),
  article({
    id: 20025,
    slug: "70-gram-gold-price-today-guide-334",
    title: "What Can Make Up 70 g of Gold Jewellery? A Mixed-Lot Checklist",
    seoTitle: "How to Value a 70 g Mixed Jewellery Lot | Aryan",
    category: "Gold weights",
    description: "Separate a 70 g lot into pieces, record their individual weights and calculate by tested grade before comparing an offer.",
    excerpt: "A 70 g jewellery lot can contain different pieces, grades and non-gold components. Start by listing the pieces and their recorded weights, then calculate by the eligible weight for each tested grade.",
    quickAnswer: "For a 70 g mixed lot, list the pieces and keep separate totals for gold of different tested purities. The whole lot’s weight is useful for checking the inventory, but the buying estimate uses the eligible weight of each group.",
    readMinutes: 2,
    image: "/journal-pexels/70-gram-gold-price-today-guide-334.webp",
    imageAlt: "Assorted gold-coloured jewellery on a table",
    imageCreditUrl: "https://www.pexels.com/photo/golden-jewelry-on-table-12320900/",
    keywords: ["70 grams gold jewellery", "70 gram mixed gold estimate", "70 gram gold price guide"],
    sections: [
      ["make-an-item-list", "Make an item list before checking the total", `
        <p>For example, a lot might contain bangles recorded at 32 g, a plain chain at 18 g and a stone-set necklace at 20 g. These illustrative invoice weights add to 70 g. They do not establish a standard weight for those items or tell you how much of the full lot will be eligible.</p>`],
      ["group-items-for-the-quote", "Group items after their purity is known", `
        <p>Ask which items were tested and whether any part of the necklace was excluded from the weight used. If the bangles and chain show the same tested purity, their eligible weights can be grouped. If the necklace is a different grade, make a separate calculation. Keep the item list so you can see where the quoted total comes from.</p>`],
      ["plan-a-partial-sale", "Ask for separate offers if you want to keep a piece", `
        <p>If you only want to sell the bangles and chain, request a quote for those pieces. Keep the necklace out of that estimate. Use the <a href="/blogs/70-gram-gold-price-today">published rate guide</a> for a starting figure and see <a href="/blogs/selling-part-of-a-gold-jewellery-set">how to organise a partial sale</a>.</p>
        <p>To estimate each group by its tested purity, use <a href="/gold-rate-calculation">the gold value calculator</a>.</p>`],
    ],
  }),
  article({
    id: 20026,
    slug: "gold-rate-weekends-bank-holidays",
    title: "Gold Rate on Weekends and Bank Holidays in India",
    seoTitle: "IBJA Gold Rate Schedule for Weekends & Holidays | Aryan",
    category: "Gold rates",
    description: "Check the IBJA publication schedule for Saturdays, Sundays and Central Government holidays, and find out which rate date to look for after a break.",
    excerpt: "IBJA does not publish new opening or closing rates on Saturdays, Sundays or Central Government holidays. On a local bank holiday, check IBJA’s published date directly and confirm branch and payment arrangements separately.",
    readMinutes: 2,
    image: "/journal-pexels/gold-rate-weekends-bank-holidays.webp",
    imageAlt: "Calendar with a pen",
    imageCreditUrl: "https://www.pexels.com/photo/a-black-and-white-calendar-with-a-pen-on-top-28353121/",
    keywords: ["gold rate on bank holidays", "gold rate weekends bank holidays", "does gold rate change on sunday"],
    sections: [
      ["check-the-publication-date", "Check the date of the last benchmark release", `
        <p>IBJA’s publication terms exclude Saturdays, Sundays and Central Government holidays. If a Friday is an excluded day, the latest published rate during the weekend may come from an earlier date. Look at the date on the latest available release. A local bank closure and IBJA’s release schedule are separate. <a href="https://ibjarates.com/index.html">IBJA official rates and terms</a></p>`],
      ["separate-hours-and-payment", "Check branch hours and payment timing separately", `
        <p>The day a benchmark is published does not tell you when a branch opens or when a payment can be processed. If you plan to visit on a holiday, check the <a href="/branches">Aryan branch directory</a> and ask the branch what appointment and payment timing applies. Confirm which buying rate the quote uses before agreeing to a sale.</p>`],
      ["after-the-holiday", "Check for a newer rate after the holiday", `
        <p>If you wait until the next working day, look for a fresh timestamp on the <a href="/gold-rate">published rates page</a>. If you compare quotes from different days, compare the rate date alongside the purity and weight. See the <a href="/blogs/weekend-gold-valuation-india">weekend visit guide</a> for a checklist you can use before leaving home.</p>`],
    ],
  }),
  article({
    id: 20027,
    slug: "tola-to-gram-converter",
    title: "Tola to Gram Converter for Gold",
    seoTitle: "Tola to Gram Converter: 1 Tola = 11.6638 g | Aryan",
    category: "Gold weights",
    description: "Convert tola to grams with a working calculator. Compare half, one and two tola, then use grams for a per-gram gold estimate.",
    excerpt: "One standard tola is 11.6638 grams. Enter your tola weight in the converter. For a gold value estimate, use the converted weight and a per-gram rate for the matching purity.",
    readMinutes: 2,
    image: "/journal-pexels/tola-to-gram-converter.webp",
    imageAlt: "Calculator and handwritten figures",
    imageCreditUrl: "https://www.pexels.com/photo/bookkeeper-writing-down-on-paper-while-using-calculator-4476375/",
    keywords: ["tola to gram converter", "1 tola in grams", "2 tola gold in grams"],
    sections: [
      ["convert-standard-tola", "Multiply the tola weight by 11.6638", `
        <p>Half a tola is approximately 5.8319 g, one tola is 11.6638 g, and two tola are 23.3276 g. To go the other way, divide grams by 11.6638. Use the printed unit on your receipt and check with the issuer if the wording is unclear. <a href="https://www.mmtcpamp.com/blog/blog-detail/1-tola-gold-into-gram">MMTC-PAMP’s explanation of tola conversion</a></p>`],
      ["enter-the-result-in-grams", "Enter the converted weight in grams mode", `
        <p>After converting, enter the result into the <a href="/gold-rate-calculation">Aryan calculator</a> in grams mode. For a normal one-tola entry, that means entering approximately 11.6638 grams. If the invoice uses pavan, use its own 8 g conversion or the pavan setting.</p>`],
      ["check-what-the-bill-weighs", "Check whether the bill records the jewellery’s total weight", `
        <p>The unit conversion tells you the same mass in grams. It leaves the gold purity and any non-gold components to be assessed separately. See the <a href="/blogs/gold-weight-conversion-chart">gold weight conversion chart</a> for other units used on jewellery bills.</p>`],
    ],
  }),
  article({
    id: 20028,
    slug: "gold-weight-conversion-chart",
    title: "Gold Weight Conversion Chart: Grams, Pavan and Tola",
    seoTitle: "Gold Weight Conversion Chart: Grams, Pavan, Tola | Aryan",
    category: "Gold weights",
    description: "Look up gold weights in grams, pavan, savaran and tola. Check which unit is printed on the bill before estimating jewellery value.",
    excerpt: "On the Aryan calculator, 1 pavan or savaran equals 8 g. One standard tola equals about 11.6638 g. Select the unit printed on your jewellery bill before converting.",
    readMinutes: 2,
    image: "/journal-pexels/gold-weight-conversion-chart.webp",
    imageAlt: "Calculator and reference figures on a desk",
    imageCreditUrl: "https://www.pexels.com/photo/office-desk-with-calculator-and-financial-report-33175669/",
    keywords: ["gold weight conversion chart", "pavan to grams chart", "sovereign to grams", "savaran in grams"],
    sections: [
      ["weight-reference", "Quick reference for jewellery weights", `
        <table><caption>Approximate gram equivalents</caption>
          <thead><tr><th scope="col">Weight on bill</th><th scope="col">Grams</th></tr></thead>
          <tbody><tr><td>0.5 pavan</td><td>4 g</td></tr><tr><td>1 pavan or savaran</td><td>8 g</td></tr><tr><td>1.5 pavan</td><td>12 g</td></tr><tr><td>5 pavan</td><td>40 g</td></tr><tr><td>10 pavan</td><td>80 g</td></tr><tr><td>0.5 standard tola</td><td>5.8319 g</td></tr><tr><td>1 standard tola</td><td>11.6638 g</td></tr><tr><td>2 standard tola</td><td>23.3276 g</td></tr></tbody></table>
        <p>If a South Indian jewellery bill uses “sovereign” as shorthand for an 8 g unit, the pavan column applies. For a sovereign coin or a bill with an unclear unit, use the stated weight on the document or get the item weighed.</p>`],
      ["convert-a-bill", "Convert each line on the bill separately", `
        <p>If one piece is listed as 2 pavan and another as 1 tola, convert them to 16 g and about 11.6638 g before adding. Use the <a href="/blogs/tola-to-gram-converter">interactive tola converter</a> for a decimal value, or select pavan mode on the <a href="/gold-rate-calculation">Aryan calculator</a> for a pavan entry.</p>`],
      ["from-weight-to-estimate", "Use the right weight for a resale estimate", `
        <p>Check whether the converted figure represents gross jewellery weight or weight used for gold. If the items have different tested grades, use separate per-gram rates. Keep the original units and numbers with your notes so the evaluator can compare them with the scale reading.</p>`],
    ],
  }),
  article({
    id: 20013,
    slug: "sell-gold-bars-biscuits-valuation-checklist",
    title: "How to Prepare a Gold Bar or Biscuit for Sale",
    seoTitle: "Sell Gold Bars or Biscuits: Valuation Checklist | Aryan",
    category: "Selling gold",
    description: "Check the weight, fineness, serial number and packaging of a gold bar before asking a buyer for an itemised offer.",
    excerpt: "Before taking a gold bar or biscuit for valuation, record its marked weight and fineness, keep any matching paperwork, and ask whether its packaging needs to be opened for testing.",
    readMinutes: 3,
    image: "/journal-pexels/sell-gold-bars-biscuits-valuation-checklist.webp",
    imageAlt: "Stack of gold bars",
    imageCreditUrl: "https://www.pexels.com/photo/stack-of-gold-bars-for-investment-and-wealth-33539240/",
    keywords: ["gold bars for sell", "sell physical gold", "24 carat gold selling rate today"],
    sections: [
      ["read-the-bar", "Match the bar to its paperwork", `
        <p>Write down the maker, marked weight and fineness. If the bar and its assay card have serial numbers, check whether they match. Keep the original packaging and invoice if you have them, and tell the branch before visiting if the wrapper has already been opened or if a document is missing.</p>
        <p>If you have several bars, label your own notes so you can tell which quoted amount belongs to which bar. Ask the buyer to confirm which items it can assess. BIS publishes information about its <a href="https://www.bis.gov.in/refineries/?lang=en">gold bullion and coin hallmarking scheme</a>.</p>`],
      ["confirm-testing", "Ask what testing requires before opening a sealed bar", `
        <p>Ask whether the evaluator can begin with the sealed bar and what happens if it needs to be tested outside the pack. Agree on what handling is involved before a seal is opened. If the bar has a case, holder or attachment, ask which weight will be used in the offer.</p>
        <p>You can check Aryan’s <a href="/documents">documents checklist</a> and call ahead with the bar’s details. The <a href="/branch-locator">branch locator</a> shows the address and visit information.</p>`],
      ["compare-bar-offers", "Compare offers for the exact same bar", `
        <p>Ask for the measured weight, the purity used, the buying rate and the amount payable for each bar. If the quote refers to a rate per 10 g, divide by ten for a like-for-like comparison with a per-gram quote of the same grade. Use the <a href="/gold-rate">published gold rates</a> as a reference and confirm how the evaluator arrived at the buying offer.</p>`],
    ],
  }),
  article({
    id: 20014,
    slug: "selling-part-of-a-gold-jewellery-set",
    title: "Can You Sell Only Part of a Gold Jewellery Set?",
    seoTitle: "Selling Part of a Gold Jewellery Set | Aryan Gold Buyers",
    category: "Selling gold",
    description: "Prepare a partial sale by separating the pieces you want to keep and asking for an individual weight, purity reading and quote for each item.",
    excerpt: "If you want to keep some pieces from a jewellery set, identify them before the valuation. Ask for separate offers on the pieces you may sell, so you can decide without including the entire set.",
    readMinutes: 2,
    image: "/journal-pexels/selling-part-of-a-gold-jewellery-set.webp",
    imageAlt: "Necklaces and earrings displayed on velvet",
    imageCreditUrl: "https://www.pexels.com/photo/elegant-gold-jewelry-display-on-velvet-stand-28347080/",
    keywords: ["sell gold jewellery", "where to sell gold jewelry", "if i sell my gold how much will i get"],
    sections: [
      ["sort-the-pieces", "Sort the pieces before your appointment", `
        <p>Put the pieces you are considering selling in one group and the pieces you want to keep in another. If a necklace shares an invoice with matching earrings, bring the invoice and explain which pieces are on the table. If a piece is part of a pair, tell the evaluator whether you are bringing one or both.</p>
        <p>Keep any detachable elements separate if you plan to retain them, and avoid taking apart settings or clasps yourself. Ask the evaluator what can be assessed separately without altering your pieces.</p>`],
      ["get-individual-valuations", "Ask for an individual valuation", `
        <p>If you bring two bangles and a ring, request a figure for each bangle and for the ring. Matching jewellery can still have a different measured weight, and a piece with a stone may be assessed differently from plain jewellery. An itemised quote makes it easier to change your selection without losing track of how the total was calculated.</p>
        <p>Use the <a href="/gold-rate-calculation">gold calculator</a> for a preliminary estimate for each known weight and purity. Read <a href="/how-it-works">Aryan’s valuation steps</a> before visiting.</p>`],
      ["confirm-the-final-selection", "Confirm what the final offer covers", `
        <p>Repeat which pieces you are willing to sell and ask the branch to confirm the final amount for that selection. Check that any piece you decided to keep is excluded from the transaction. The <a href="/services/sell-gold">Sell Gold page</a> explains what to bring if you choose to visit.</p>`],
    ],
  }),
  article({
    id: 20015,
    slug: "one-gram-ten-gram-gold-selling-rate",
    title: "How to Read 1 Gram and 10 Gram Gold Selling Rates",
    seoTitle: "1 Gram vs 10 Gram Gold Selling Rate | Aryan Gold Buyers",
    category: "Gold rates",
    description: "Convert a 10 g gold rate to a selling estimate per gram, match the purity grade and check the date before comparing quotes.",
    excerpt: "Divide a per-10-gram rate by 10 to get the per-gram figure for the same purity and timestamp. Then apply the rate to the eligible weight of the item you are considering selling.",
    readMinutes: 3,
    image: "/journal-pexels/one-gram-ten-gram-gold-selling-rate.webp",
    imageAlt: "A close-up of stacked metal coins",
    imageCreditUrl: "https://www.pexels.com/photo/stack-of-old-golden-and-silver-coins-3222683/",
    keywords: ["1 gram gold selling price", "10 gram gold selling price", "sell gold price per gram"],
    sections: [
      ["check-the-label", "Check the unit before comparing rates", `
        <p>If one page shows ₹94,000 per 10 g and another shows ₹9,400 per gram, those are equivalent only when they refer to the same gold grade and rate basis. Both amounts here are hypothetical. Read the unit next to the number instead of inferring it from the size of the figure.</p>
        <p>Check the update date and whether the page describes a benchmark, an indicative estimate or a buying rate. The <a href="/gold-rate">Aryan Gold Buyers rates page</a> provides published rates with their status.</p>`],
      ["match-the-purity", "Match the grade before multiplying by weight", `
        <p>Pick the rate for the purity on the quote. For example, using a hypothetical matching rate of ₹9,400 per gram for an eligible weight of 3.6 g gives ₹33,840 before any adjustments. Use the decimal reading shown on the assessment. Rounding 3.6 g to 4 g before multiplying would give a different estimate.</p>
        <p>When the rate already applies to the tested purity, use it directly with the eligible jewellery weight. If you have two pieces of different purities, make separate estimates using the matching rates in the <a href="/gold-rate-calculation">gold calculator</a>.</p>`],
      ["compare-the-two-quotes", "Put both offers into the same units", `
        <p>Write down the rate per gram, tested purity, eligible weight and final amount on each quote. If one buyer used total weight and the other assessed a smaller weight after accounting for non-gold parts, ask how both figures were obtained. For more help reading the breakdown, see <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">how to compare itemised gold offers</a>.</p>`],
    ],
  }),
  article({
    id: 20016,
    slug: "sell-gold-payment-and-transaction-record",
    title: "Selling Gold for Cash? Confirm the Payment and Transaction Details",
    seoTitle: "Selling Gold: Payment Method and Receipt Checklist | Aryan",
    category: "Selling gold",
    description: "Know what to confirm about the payable amount, available payment method, timing and transaction record before accepting an old-gold offer.",
    excerpt: "If you’re searching for cash for gold, ask the branch which payment method applies to your transaction. Confirm the final amount, when payment is expected and what transaction record you will receive before accepting.",
    readMinutes: 2,
    image: "/journal-pexels/sell-gold-payment-and-transaction-record.webp",
    imageAlt: "Hands counting money beside paperwork",
    imageCreditUrl: "https://www.pexels.com/photo/hands-counting-money-on-a-desk-with-documents-35221791/",
    keywords: ["cash for gold near me", "sell gold for money", "sell gold for cash near me"],
    sections: [
      ["confirm-the-payable-amount", "Confirm the amount you will actually receive", `
        <p>Ask the evaluator to show which items are included, the tested purity, the eligible weight and the buying rate. If there is an adjustment, ask what it covers and how it affects the final amount. An estimate from a calculator or a quoted headline rate is a starting point for this conversation.</p>
        <p>Read <a href="/services/sell-gold">how Aryan Gold Buyers assesses old gold</a> and check the <a href="/documents">documents needed for your visit</a>.</p>`],
      ["ask-about-payment", "Ask which payment method and timing apply", `
        <p>Tell the branch if you have a preferred payment method and ask what it can offer for your transaction. Confirm when payment is expected and whether any document or verification step still has to be completed. If payment is by transfer, make sure any details you supply are correct and ask how the branch will confirm the transfer.</p>`],
      ["keep-the-transaction-record", "Check the transaction record before you leave", `
        <p>Ask for a record of the items sold, the final amount, the branch and the transaction date. If there is a payment reference, keep it with your record so you can follow up if needed. If you sold only some of the items you brought, confirm the record lists the ones you agreed to sell.</p>
        <p>To ask about a specific location before travelling, use the <a href="/branch-locator">Aryan Gold Buyers branch locator</a>.</p>`],
    ],
  }),
  article({
    id: 20001,
    slug: "gold-fixing-benchmark-vs-jewellery-quote",
    title: "What Is Gold Fixing, and Why Is Your Jewellery Quote Different?",
    seoTitle: "Gold Fixing vs Your Jewellery Quote | Aryan Gold Buyers",
    category: "Gold rates",
    description: "Learn how the LBMA Gold Price is set, how IBJA rates are quoted in India, and what to ask about the rate used for your old gold.",
    excerpt: "Gold fixing is the process of setting a benchmark gold price at a scheduled auction. A jewellery buying offer also depends on the rate the buyer applies, the tested purity and the weight used in the valuation.",
    readMinutes: 3,
    image: "/journal-pexels/gold-fixing-benchmark-vs-jewellery-quote.webp",
    imageAlt: "Stacks of gold-coloured coins",
    imageCreditUrl: "https://www.pexels.com/photo/stacks-of-gold-coins-collection-5805712/",
    keywords: ["gold fixing", "gold price benchmark", "gold jewellery selling rate"],
    sections: [
      ["what-gold-fixing-means", "What does gold fixing mean?", `
        <p>In price reports, gold fixing usually refers to the process behind the LBMA Gold Price, a benchmark for gold delivered in London. ICE Benchmark Administration administers the auction. The price is set at 10:30 a.m. and 3:00 p.m. London time on auction days and is quoted in US dollars per troy ounce.</p>
        <p>Those scheduled prices are snapshots. The market can move between auctions. If you see a headline with a time attached, check whether it names the London benchmark, an intraday market price or a rate published in India. <a href="https://www.lbma.org.uk/prices-and-data/about-lbma-dauly-auction-prices">LBMA’s daily auction price guide</a></p>`],
      ["compare-the-units", "Compare the currency, unit and purity", `
        <p>The India Bullion and Jewellers Association (IBJA) publishes opening and closing benchmark rates in rupees for different gold grades, including 999, 916 and 750. Its gold table uses 10 grams. For example, a hypothetical 916 rate of ₹90,000 per 10 grams is ₹9,000 per gram at that same grade. The calculation changes the unit only. <a href="https://ibjarates.com/index.html">IBJA’s published rates</a></p>
        <p>If you start from a price quoted for 916 gold, the rate already reflects that grade. Multiplying it by 0.916 again would reduce the estimate twice. If you start from a fine-gold rate, apply the measured purity once to estimate the fine gold contained in the piece.</p>`],
      ["understand-the-buying-offer", "Ask how the branch arrived at your offer", `
        <p>Use the <a href="/gold-rate">Aryan Gold Buyers rates page</a> to see the published rate and when it was updated. At a valuation, ask the evaluator to show the purity reading, the weight used and the buying rate applied. For a pendant with a stone, ask whether the recorded weight includes the stone and how the offer accounts for it. If you compare offers, compare the final amount and ask how any adjustments were calculated.</p>
        <p>See <a href="/how-it-works">how Aryan Gold Buyers weighs and tests gold</a>. If the quote is for a Saturday or Sunday, <a href="/blogs/weekend-gold-valuation-india">check how weekends affect benchmark publication</a>.</p>`],
    ],
  }),
  article({
    id: 20002,
    slug: "bormala-necklace-valuation-checklist",
    title: "How Is a Bormala Necklace Valued?",
    seoTitle: "Bormala Necklace Valuation: What to Bring | Aryan",
    category: "Gold purity",
    description: "Get a bormala necklace ready for valuation. Check what to bring, which parts to point out and what to confirm on the buyer’s written quote.",
    excerpt: "A bormala is a traditional Maharashtrian necklace associated with beads shaped like the bor, or jujube fruit. Its resale valuation depends on the necklace in front of the evaluator, including the beads, clasp and any non-gold components.",
    readMinutes: 3,
    image: "/journal-pexels/bormala-necklace-valuation-checklist.webp",
    imageAlt: "Gold-coloured jewellery detail for illustration",
    imageCreditUrl: "https://www.pexels.com/photo/elegant-gold-bracelet-on-display-stand-28933800/",
    keywords: ["bormala", "bormala necklace", "bormala gold valuation"],
    sections: [
      ["what-to-identify", "Identify what is on the strand", `
        <p>Look at the necklace with its clasp open. The strand may have beads of different sizes, a thread or wire, and a clasp or extension added later. An heirloom may have a replacement bead or a repaired joint. If you know what has changed, point it out during the valuation. This gives the evaluator a reason to look at each relevant part separately.</p>
        <p>The Marathi name also appears as bormaal or bor mala. A design name helps describe the piece, while the test and the measurements help establish its gold content. <a href="https://museumofmaterialmemory.com/chinch-peti-memory-a-world-i-inherited/">Museum of Material Memory’s account of Marathi jewellery terms</a></p>`],
      ["gross-and-net-weight", "Ask what the scale weight includes", `
        <p>The gross weight is the reading for the complete necklace. It can include the string, clasp, decorative elements and anything sitting inside or between the beads. Ask which parts the evaluator included in the working gold weight and how any exclusions were established. The size or number of beads alone tells you little about their thickness, construction or gold content.</p>
        <p>If the necklace has a pendant that unclips, ask for separate figures for the strand and pendant. If you intend to keep an heirloom clasp or pendant, say so before accepting a quote. Ask what the proposed test involves before any handling that could alter the piece.</p>`],
      ["check-purity-and-paperwork", "Check purity, paperwork and the quote", `
        <p>Show the evaluator any hallmark or purchase record you have. Ask which part was tested, especially if a clasp or bead was replaced. See <a href="/how-it-works">how a branch valuation works</a> and review the <a href="/documents">documents checklist</a> before travelling.</p>
        <p>When you get the quote, record the pieces included, the measured weight, tested purity and buying rate. Check these four details before comparing it with a second quote. If you are ready to bring the necklace in, <a href="/branch-locator">find an Aryan Gold Buyers branch</a> and confirm its hours.</p>
        <p>If you are identifying the design first, read <a href="/blogs/gold-bormala">what a gold bormala necklace is</a>.</p>`],
    ],
  }),
  article({
    id: 20003,
    slug: "70-gram-gold-resale-estimate",
    title: "How to Estimate the Resale Value of 70 g of Gold Jewellery",
    seoTitle: "70 g Jewellery Resale Estimate: 18K vs 22K | Aryan",
    category: "Gold weights",
    description: "Compare worked resale examples for 70 g of 18K and 22K jewellery. See how stones and fittings affect eligible weight before you compare offers.",
    excerpt: "For a 70 gram gold price estimate, multiply the eligible jewellery weight by the matching per-gram rate for its purity. If 70 g is the complete weight including stones or fittings, the weight used in the quote may be lower.",
    readMinutes: 3,
    image: "/journal-pexels/70-gram-gold-resale-estimate.webp",
    imageAlt: "Jewellery arranged in ceramic dishes",
    imageCreditUrl: "https://www.pexels.com/photo/gold-jewelries-on-ceramic-containers-12865907/",
    keywords: ["70 gram gold price", "70 gram gold price in india", "70g gold resale value"],
    sections: [
      ["which-rate-to-use", "Choose a rate that matches the gold", `
        <p>Start with the <a href="/gold-rate">published gold rates</a> and check the date, unit and purity shown. If the 22K or 18K rate is already expressed per gram for that purity, use it as displayed. If you are looking at a rate quoted per 10 g, divide by 10 first. Then enter the weight in grams in the <a href="/gold-rate-calculation">Aryan Gold Buyers calculator</a>.</p>
        <p>If a bill uses pavan, check its unit before typing the number. At 8 grams per pavan, 70 grams is 8.75 pavan. Enter 70 in grams mode or 8.75 in pavan mode for the same weight.</p>`],
      ["worked-example", "Worked example for 22K and 18K", `
        <p>These made-up per-gram rates show the arithmetic. They are example inputs, independent of the latest market rates or any actual buying offer.</p>
        <table>
          <caption>Illustrative estimates before any adjustments</caption>
          <thead><tr><th scope="col">Eligible weight</th><th scope="col">Purity</th><th scope="col">Example rate per gram</th><th scope="col">Estimated value</th></tr></thead>
          <tbody>
            <tr><td>70 g</td><td>22K</td><td>₹9,000</td><td>₹6,30,000</td></tr>
            <tr><td>70 g</td><td>18K</td><td>₹7,350</td><td>₹5,14,500</td></tr>
            <tr><td>64 g</td><td>22K</td><td>₹9,000</td><td>₹5,76,000</td></tr>
          </tbody>
        </table>
        <p>The third row shows how the estimate changes if the jewellery weighs 70 g as a whole but the evaluator measures only 64 g as eligible. The 6 g difference is an example. It has to be assessed for the actual items.</p>`],
      ["mixed-purities", "Calculate mixed jewellery in groups", `
        <p>Suppose the 70 g comes from 40 g of eligible 22K jewellery and 30 g of eligible 18K jewellery. Using the example inputs above, the two estimates are ₹3,60,000 and ₹2,20,500, for a total of ₹5,80,500. Group the pieces by tested purity so the arithmetic matches the items you plan to sell.</p>
        <p>Bring your items and any records you have. Ask for the weight and purity of each group, the buying rate and the amount you would receive. The <a href="/services/sell-gold">Sell Gold page</a> explains what to bring for an in-person quote.</p>
        <p>For the latest published rate, see the <a href="/blogs/70-gram-gold-price-today">70 gram gold price guide</a>.</p>`],
    ],
  }),
  article({
    id: 20004,
    slug: "weekend-gold-valuation-india",
    title: "Selling Gold on a Weekend in India? What Rate Should You Check?",
    seoTitle: "Selling Gold on a Saturday or Sunday in India | Aryan",
    category: "Gold rates",
    description: "Planning a weekend gold valuation? Check branch hours, ask which buying rate applies and confirm the payment timing before you visit.",
    excerpt: "IBJA does not publish new opening or closing rates on Saturdays, Sundays or Central Government holidays. For a weekend valuation, check the date on the displayed rate and ask the branch which buying rate it would use for your visit.",
    readMinutes: 3,
    image: "/journal-pexels/weekend-gold-valuation-india.webp",
    imageAlt: "Calendar and pen on a desk",
    imageCreditUrl: "https://www.pexels.com/photo/planning-and-productivity-with-a-calendar-and-pen-28451254/",
    keywords: ["does gold rate change on saturday and sunday in india", "does gold rate change on sunday", "weekend gold rate india"],
    sections: [
      ["saturday-and-sunday-rates", "Does IBJA publish a Saturday or Sunday gold rate?", `
        <p>No. IBJA publishes an opening (AM) and closing (PM) rate on publication days, and its terms exclude Saturdays, Sundays and Central Government holidays. On a normal weekend the most recent release may be Friday’s PM rate. If Friday was a holiday, check the actual date of the latest release. <a href="https://ibjarates.com/index.html">IBJA rates and publication terms</a></p>
        <p>The date on the rate matters more than the date you opened the page. A “today” label on a retailer’s page may describe its display or quote date. Check the underlying rate and timestamp before using the number to compare offers.</p>`],
      ["can-a-weekend-quote-change", "Can a buyer’s quote change over the weekend?", `
        <p>A buyer can quote its own rate while IBJA’s latest published rate stays the same. The amount you are offered can also change because the valuation uses the piece’s tested purity and the weight eligible for purchase. Ask for the buying rate used and how long the quote is valid. See <a href="/blogs/gold-fixing-benchmark-vs-jewellery-quote">how a gold benchmark differs from a jewellery quote</a>.</p>
        <p>If a weekend quote and a Monday quote differ, compare the date, purity, weight, per-gram rate and any adjustments side by side. That will show whether the difference comes from the rate or from how the item was valued.</p>`],
      ["weekend-visit-checklist", "What to check before visiting on a weekend", `
        <ol>
          <li>Check the timestamp and purity on <a href="/gold-rate">Aryan Gold Buyers’ published gold rates</a>.</li>
          <li>Open your location in the <a href="/branches">branch directory</a> and confirm Saturday, Sunday or holiday hours. Gold benchmark publication and branch opening hours follow separate schedules.</li>
          <li>Check the <a href="/documents">documents you need for a valuation</a> and call before travelling if you need help with a missing purchase record.</li>
          <li>Ask the branch to confirm the rate basis and quote validity for your appointment.</li>
        </ol>
        <p>If you are planning a Sunday visit, confirm the specific branch’s hours first. If it is closed, use the latest published rate for a rough estimate and ask the branch what rate is applicable when you visit.</p>
        <p>For benchmark publication dates, see the <a href="/blogs/gold-rate-weekends-bank-holidays">IBJA weekend and holiday rate schedule</a>.</p>`],
    ],
  }),
  article({
    id: 20005,
    slug: "old-gold-missing-invoice-visit-checklist",
    title: "Can You Sell Old Gold Without the Original Bill?",
    seoTitle: "Sell Gold Without the Original Bill | Aryan Gold Buyers",
    category: "Selling gold",
    description: "Find out what to tell the branch, which records to set aside and what to confirm before bringing in jewellery without the original purchase bill.",
    excerpt: "If you have misplaced the original gold purchase bill, call Aryan Gold Buyers before visiting. Tell the team what you want to sell and what records you still have so it can confirm whether the item can be assessed.",
    readMinutes: 2,
    image: "/journal-pexels/old-gold-missing-invoice-visit-checklist.webp",
    imageAlt: "Hands reviewing and signing paperwork",
    imageCreditUrl: "https://www.pexels.com/photo/a-close-up-shot-of-a-person-signing-a-document-8730982/",
    keywords: ["sell gold without bill", "sell old gold jewellery"],
    sections: [
      ["describe-the-piece", "Describe the item when you call", `
        <p>Tell the branch whether you have a ring, chain, set, coin or another item, and whether you bought it yourself, received it as a gift or inherited it. Mention any hallmark or original packaging you can identify. If someone else owns the item or a lender still holds it, say so at the start so the team can explain which process applies.</p>
        <p>Check the <a href="/documents">Aryan Gold Buyers documents page</a> or call <a href="tel:+919117125555">+91 9117 125 555</a>. The team can confirm what to bring for your specific case.</p>`],
      ["collect-available-records", "Set aside the records you still have", `
        <p>Look for a duplicate invoice, an original jeweller’s record or a document that explains how the item came to you. If you think the seller may have a copy, ask for one using the approximate purchase date and item description. Share with the branch what you actually have and ask which records it can review. A purity mark helps identify a piece’s stated grade. Ownership and eligibility are checked separately.</p>`],
      ["confirm-the-visit", "Confirm what can happen at the visit", `
        <p>Ask whether the team can assess the piece, which identification it requires and whether anything else is needed to proceed with a sale. Keep records for different items separate, especially if some pieces still have bills. Once the team has explained the next step, use the <a href="/branch-locator">branch locator</a> for the address and hours. The <a href="/services/sell-gold">Sell Gold page</a> explains how weight, purity and the rate are used in the valuation.</p>`],
    ],
  }),
  article({
    id: 20006,
    slug: "selling-gold-coins-original-packaging-checklist",
    title: "Selling Gold Coins? What to Check Before Opening the Packaging",
    seoTitle: "Selling Gold Coins With or Without the Pack | Aryan Gold Buyers",
    category: "Selling gold",
    description: "Prepare gold coins for a resale quote. Check the marked weight, fineness, invoice and packaging before arranging a valuation.",
    excerpt: "Before selling a gold coin, record its marked weight and fineness and keep any invoice or original packaging. Ask the buyer whether it needs to inspect the coin outside the pack before opening a sealed item.",
    readMinutes: 2,
    image: "/journal-pexels/selling-gold-coins-original-packaging-checklist.webp",
    imageAlt: "Hands holding gold- and silver-coloured coins",
    imageCreditUrl: "https://www.pexels.com/photo/a-person-holding-silver-and-gold-coins-10972831/",
    keywords: ["can i sell gold coins", "gold coin selling price", "where to sell gold coins"],
    sections: [
      ["identify-the-coin", "Record the maker, weight and fineness", `
        <p>Look at the front and back of the coin or read the label on the pack. Write down the maker or mint, weight and any fineness marking. Check whether the printed weight refers to the coin itself. The weight of a sealed pack, presentation case or mount cannot be used as the coin’s gold weight.</p>
        <p>Coins and bullion have their own hallmarking scheme in India. Keep any documentation your coin came with, and ask how its purity will be verified for the quote. <a href="https://www.bis.gov.in/refineries/?lang=en">BIS information for gold bullion and coins</a></p>`],
      ["packed-and-loose-coins", "Ask how sealed and loose coins are evaluated", `
        <p>If you have a sealed coin, call ahead to ask whether the buyer can assess it in the pack and when opening it would be required. If it is loose, bring any invoice or certificate that identifies it. If a coin is set into a pendant or bezel, point out the mount so the evaluator can explain how it will be accounted for. Avoid cleaning or changing the item before the visit.</p>`],
      ["ask-for-itemised-quote", "Compare quotes coin by coin", `
        <p>For each coin, ask which weight, purity and per-gram rate the buyer used. Confirm the final amount and payment method, including any adjustment listed on the quote. If you believe an unusual coin may have collector value, consider a specialist appraisal before accepting a quote based on gold content alone.</p>
        <p>Check <a href="/gold-rate">Aryan’s published rates</a> before visiting, and use the <a href="/branch-locator">branch locator</a> to check where to bring the coins. Confirm acceptance of your specific item with the branch first.</p>`],
    ],
  }),
  article({
    id: 20007,
    slug: "white-gold-ring-valuation-guide",
    title: "White Gold Selling Rate: How to Estimate What Your Ring Is Worth",
    seoTitle: "White Gold Selling Rate and Resale Value | Aryan",
    category: "Gold purity",
    description: "Find out how to estimate the white gold selling rate for a ring using tested purity, eligible gold weight and a matching per-gram buying rate.",
    excerpt: "A white gold ring is valued using its tested gold purity and the weight used in the quote. Its colour, surface finish and original retail price do not tell you how much gold the buyer can value.",
    readMinutes: 3,
    image: "/journal-pexels/white-gold-ring-valuation-guide.webp",
    imageAlt: "Gemstone rings shown for illustration",
    imageCreditUrl: "https://www.pexels.com/photo/elegant-gold-and-diamond-rings-in-minimalist-setting-30541187/",
    keywords: ["white gold selling rate", "white gold resale value", "sell white gold jewellery", "18k gold selling price today"],
    sections: [
      ["white-gold-selling-rate", "Is there a separate white gold selling rate?", `
        <p>For a plain white gold ring, start with the buying rate for the ring’s tested karat and multiply it by the eligible metal weight. In a stone-set ring, ask whether the weight used in the quote excludes stones and other non-gold parts. Compare the final amount payable after any adjustments. The <a href="/gold-rate">published gold rates</a> are a reference. Ask for the rate and offer for your actual item.</p>
        <p>If you are weighing offers from gold buyers near you, use our <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">guide to comparing gold-buying quotes</a>. Use the <a href="/branch-locator">Aryan branch locator</a> to check where you can ask about a valuation.</p>`],
      ["white-gold-colour", "Start with karat and fineness", `
        <p>White gold is a gold alloy. Some pieces have a rhodium finish, and appearance alone cannot establish karat or distinguish it from another pale metal. Show the evaluator any marking or invoice, and mention if the ring was resized or replated. Ask how the material and purity are confirmed. <a href="https://4cs.gia.edu/en-us/blog/buying-guide-white-yellow-rose-gold-engagement-rings/">GIA’s guide to gold alloys and finishes</a></p>
        <p>A verified 750 grade means 750 parts gold per thousand, the fineness used for 18K under BIS hallmarking. Two pieces of the same tested purity and eligible weight contain the same estimated amount of gold, whether the alloy looks white or yellow. <a href="https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/hallmarking-faq/?lang=en">BIS gold hallmarking FAQ</a></p>`],
      ["stones-and-settings", "Find out whether the quoted weight includes the stone", `
        <p>The scale reading for a ring with a centre stone includes the whole piece. Ask which parts are included in the gold weight, whether the stone is valued separately and what handling the assessment involves. If you intend to retain the stone, tell the evaluator before agreeing to any work on the ring.</p>
        <p>For an example, suppose the complete ring weighs 6 g but 5 g is assessed as 18K metal. That is equivalent to about 3.75 g of fine gold. With a matching 18K per-gram rate, use 5 g directly. If you are working from a fine-gold rate, use the fine-gold equivalent instead.</p>`],
      ["compare-the-offer", "Ask for a breakdown you can compare", `
        <p>Record the tested grade, weight used, applied rate and any amount attributed to other components. Then compare the final offer with any other quote for the same ring. Use the <a href="/gold-rate-calculation">Aryan Gold Buyers calculator</a> for an estimate and see <a href="/how-it-works">how an in-person assessment works</a>.</p>`],
    ],
  }),
  article({
    id: 20008,
    slug: "22k-gold-selling-price-vs-exchange-credit",
    title: "22 Carat Gold Selling Price vs Exchange Credit",
    seoTitle: "22 Carat Gold Selling Price vs Exchange Rate | Aryan Gold Buyers",
    category: "Gold rates",
    description: "Compare a 22K gold sale offer with jewellery exchange credit using a worked example and the four numbers to ask for.",
    excerpt: "A 22 carat selling price is used to quote an outright sale. An exchange credit is applied to a replacement purchase. To compare them, ask what you would receive for selling the old gold and what you would pay in total for the new piece.",
    readMinutes: 3,
    image: "/journal-pexels/22k-gold-selling-price-vs-exchange-credit.webp",
    imageAlt: "Gold-coloured bracelets displayed on stands",
    imageCreditUrl: "https://www.pexels.com/photo/elegant-display-of-gold-bracelets-on-stands-37401926/",
    keywords: ["22 carat gold exchange rate", "22 carat gold selling price", "916 gold selling rate today"],
    sections: [
      ["match-the-gold-grade", "Check the rate’s purity and unit", `
        <p>BIS pairs 22K with 916 fineness in its gold jewellery hallmarking grades. If a quote shows a 916 rate, confirm whether it is per gram or per 10 g and whether it applies to your item’s measured gold weight. When the starting rate already represents 916 gold, use it with that grade’s eligible weight. <a href="https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/hallmarking-faq/?lang=en">BIS gold hallmarking FAQ</a></p>`],
      ["compare-the-two-offers", "Compare the final out-of-pocket amounts", `
        <p>Imagine a retailer quotes ₹80,000 in exchange credit and ₹1,15,000 as the full price of a replacement piece. You would pay ₹35,000 after the credit. If a separate buyer offers ₹78,000 for the old piece and another shop quotes ₹1,10,000 for a comparable replacement, your net outlay would be ₹32,000. The larger exchange credit in this example results in the higher overall cost.</p>
        <p>Use these figures only to understand the arithmetic. If you are shopping for a replacement, compare pieces of equivalent weight, purity and specifications. Get the total price for each piece in writing, including applicable charges.</p>`],
      ["four-numbers-to-write-down", "Write down four numbers before deciding", `
        <ol><li>The eligible old-gold weight used in the quote.</li><li>The per-gram rate for the tested grade.</li><li>The final amount payable to you or the credit usable against a purchase.</li><li>The complete price of any replacement you are considering.</li></ol>
        <p>Check <a href="/gold-rate">Aryan Gold Buyers’ published rates</a> and their timestamp. If you want to understand what an outright sale would pay, see <a href="/services/sell-gold">how to bring your items for a valuation</a>.</p>`],
    ],
  }),
  article({
    id: 20009,
    slug: "compare-old-gold-buyers-with-itemised-quotes",
    title: "How to Compare Gold Buyers Near You Before Selling",
    seoTitle: "Compare Gold Buyers Near You and Selling Rates | Aryan",
    category: "Selling gold",
    description: "Comparing Benaka Gold, White Gold or Muthoot Gold Point? Check the tested purity, eligible weight, buying rate and final amount for the same jewellery.",
    excerpt: "When comparing nearby gold buyers, ask each one to show the weight, tested purity, buying rate and final amount for the same items. An advertised per-gram rate alone does not tell you which offer pays more.",
    readMinutes: 3,
    image: "/journal-pexels/compare-old-gold-buyers-with-itemised-quotes.webp",
    imageAlt: "Hand comparing or recording figures on paper",
    imageCreditUrl: "https://www.pexels.com/photo/person-writing-on-white-paper-8927687/",
    keywords: ["compare gold buyers near me", "gold selling rate today", "Benaka Gold selling rate", "White Gold Company sell gold", "Muthoot Gold Point sell gold"],
    sections: [
      ["compare-gold-buyers-near-you", "What to ask Benaka Gold, White Gold or Muthoot Gold Point", `
        <p>If you are checking Benaka Gold’s rate today, looking for a White Gold Company branch or asking about Muthoot Gold Point’s gold buyback, confirm that the location buys your type of jewellery. Ask each buyer for the time and date of the quote, the tested purity, the weight it will pay for and the amount you will receive. If an advertised offer mentions cash for gold, ask how and when payment is made.</p>
        <p>If you searched “Can I sell my gold to Muthoot Finance?”, check the provider name before you visit. Muthoot Gold Point identifies itself as a gold-buying service of Muthoot Exim. If Muthoot Finance holds your gold against a loan, ask the lender for the closure amount and how to collect the jewellery. Our <a href="/blogs/how-to-release-pledged-gold">pledged-gold release guide</a> explains what to ask.</p>
        <p>Aryan Gold Buyers is an independent option for a second valuation. <a href="/services/sell-gold">See how to sell old gold with Aryan</a> or <a href="/branch-locator">find an Aryan branch near you</a> to compare an offer for the same pieces.</p>`],
      ["compare-like-for-like", "Get both quotes for the same items", `
        <p>If you bring two chains and a ring, ask each buyer to quote the same three pieces. Keep a note of any item excluded from an offer. Ask whether every piece was tested and whether any piece was assigned a different purity. These details matter even when the totals look close.</p>
        <p>Use the <a href="/branch-locator">Aryan Gold Buyers branch locator</a> to find a location and see <a href="/how-it-works">how the assessment is explained</a> before getting a second quote.</p>`],
      ["worked-comparison", "Compare the final amount alongside the rate", `
        <p>Suppose one quote uses an eligible weight of 10 g at an illustrative rate of ₹9,000 per gram, giving ₹90,000 before any adjustments. Another uses 9.5 g at ₹9,200 per gram, giving ₹87,400. The second quote uses a higher rate and gives a lower starting total. Ask both buyers why the eligible weights differ before treating either as the better offer.</p>
        <p>Record when each quote was issued, the net amount payable and when the payment is expected. If a buyer quotes a rate per 10 g, convert it to a per-gram figure before comparing it with the other offer. The <a href="/gold-rate">published rates page</a> gives you a dated reference for your calculation.</p>`],
      ["questions-after-the-quote", "Ask what changed before making a decision", `
        <p>If a quote changes during the visit, ask whether the buyer updated the rate, measured a different weight or revised the purity after another test. For a lot with several items, request an itemised breakdown and confirm which pieces the final price covers. Check the <a href="/services/sell-gold">Sell Gold page</a> for what to bring and which steps to expect.</p>`],
    ],
  }),
  article({
    id: 20010,
    slug: "sell-gold-chain-clasp-and-pendant-valuation",
    title: "Selling a Gold Chain? Check the Clasp, Pendant and Repairs",
    seoTitle: "Sell a Gold Chain: Clasp and Pendant Valuation | Aryan",
    category: "Gold purity",
    description: "Prepare a gold chain for valuation, including detachable pendants, replacement clasps, repaired links and mixed purities.",
    excerpt: "If you want to sell a gold chain, tell the evaluator about any detachable pendant, replaced clasp or repaired links. Ask for the chain and pendant to be listed separately if you may keep one of them.",
    readMinutes: 2,
    image: "/journal-pexels/sell-gold-chain-clasp-and-pendant-valuation.webp",
    imageAlt: "Close-up of a gold necklace",
    imageCreditUrl: "https://www.pexels.com/photo/close-up-photo-of-gold-necklace-14111399/",
    keywords: ["sell gold chain", "sell old gold jewellery", "gold jewelry selling price"],
    sections: [
      ["decide-what-you-are-selling", "Tell the evaluator which pieces are for sale", `
        <p>A chain may have been bought separately from its pendant. Bring their records if you have them. If the pendant unclips and you intend to keep it, tell the evaluator before the chain is weighed. If you are considering selling both parts, ask for a quote for each so you can decide later.</p>
        <p>If a pendant has stones or inlay, ask how the offer accounts for the parts that will not be valued as gold. You can review <a href="/how-it-works">Aryan’s testing and valuation steps</a> before visiting.</p>`],
      ["point-out-repairs", "Show any replaced clasp or repaired links", `
        <p>Tell the evaluator if you know the chain was shortened, repaired or fitted with a new clasp. A mark on one component helps identify the stated grade there. Ask which parts were tested and how a different reading on another component will affect the offer.</p>
        <p>For a broken chain, bring loose links or both pieces if you still have them. If a repair receipt lists the work, keep it with the relevant chain.</p>`],
      ["review-the-chain-quote", "Check which weight went into the quote", `
        <p>Ask for the weight used for the chain, its tested purity and the applied per-gram rate. If the pendant is included, confirm whether it has a separate figure. Use the <a href="/gold-rate-calculation">gold value calculator</a> for an estimate and check the <a href="/documents">documents to bring</a> before making a branch visit.</p>`],
    ],
  }),
  article({
    id: 20011,
    slug: "sell-gold-from-home-or-visit-branch",
    title: "Sell Gold From Home or Visit a Branch? How to Choose",
    seoTitle: "Sell Gold From Home or Visit a Branch | Aryan Gold Buyers",
    category: "Selling gold",
    description: "Compare a doorstep gold appointment with a branch valuation. Check coverage, appointment details, paperwork and when a branch may suit you better.",
    excerpt: "A doorstep appointment lets eligible customers have gold assessed in person at home. A branch visit may be simpler if you want to compare several offers nearby or prefer to show your documents at the branch.",
    readMinutes: 3,
    image: "/journal-pexels/sell-gold-from-home-or-visit-branch.webp",
    imageAlt: "Necklace on a table",
    imageCreditUrl: "https://www.pexels.com/photo/necklace-on-table-9313906/",
    keywords: ["sell gold from home", "sell gold at home", "sell gold on line"],
    sections: [
      ["choose-the-setting", "Choose where you want the assessment", `
        <p>If travel is difficult, request <a href="/services/doorstep-valuation">doorstep valuation</a> and share your PIN code so the team can confirm coverage. Wait for the appointment time and ask how to recognise the evaluator when they arrive. Keep the items you want assessed separate from jewellery you intend to keep.</p>
        <p>If you are comparing several buyers or have questions about a missing invoice, call the branch ahead and check what it can assess before you travel. The <a href="/branch-locator">branch locator</a> shows addresses and visit details.</p>`],
      ["what-online-start-means", "What an online enquiry can tell you", `
        <p>Use the <a href="/gold-rate-calculation">calculator</a> to estimate value if you know the weight and purity. An online form can help arrange a visit. A photo or weight estimate alone leaves questions about stones, fittings and mixed purity, so the team confirms the offer after examining the items in person.</p>`],
      ["confirm-the-same-details", "Ask the same questions in either setting", `
        <p>Before making a decision, ask which pieces were evaluated, how the weight and purity were established, and which rate was applied. If you decide to proceed, confirm the documents, payment method and transaction record first. Keep a copy of the valuation figures so you can compare an at-home and a branch quote on the same basis.</p>`],
    ],
  }),
  article({
    id: 20012,
    slug: "pledged-gold-lender-closure-quote-checklist",
    title: "Releasing Pledged Gold? What to Check on the Lender’s Closure Quote",
    seoTitle: "Pledged Gold Release: Lender Closure Quote Checklist | Aryan",
    category: "Gold loans",
    description: "Prepare for a pledged gold enquiry by checking the closure amount, validity date, collection branch and release instructions with your lender.",
    excerpt: "Ask your lender for the total needed to close the gold loan, the date through which that figure is valid, and where and how the jewellery can be collected. Keep that figure separate from any estimate of what the gold might sell for later.",
    readMinutes: 3,
    image: "/journal-pexels/pledged-gold-lender-closure-quote-checklist.webp",
    imageAlt: "Hand with a pen above an unsigned document",
    imageCreditUrl: "https://www.pexels.com/photo/a-person-about-to-sign-the-document-8441783/",
    keywords: ["pledged gold release", "sell pledged gold", "pledged gold buyers in bangalore"],
    sections: [
      ["check-the-reference-and-date", "Match the closure quote to the right loan", `
        <p>Check the borrower name, loan reference and date on the lender’s statement. If you renewed the loan, ask the lender which reference is current. If the lender holds more than one pledged packet, ask which packet and jewellery items would be released after the quoted amount is settled.</p>
        <p>Ask the lender for the full closure amount for the date you expect to proceed, what that amount includes and whether you need an updated quote if your visit moves. If you have a notice or deadline, confirm the date with the lender directly.</p>`],
      ["confirm-collection", "Confirm who collects the jewellery and where", `
        <p>Ask which location holds the gold, whether the borrower must attend, which identification is needed, and how the lender records release. Ask in advance whether the loan closure and jewellery collection can be completed on the same visit. Follow the lender’s instructions for payment and retain its closure or release documents.</p>
        <p>Review <a href="/documents#release-pledged-gold">Aryan’s pledged-gold document checklist</a> before contacting the team, and keep the latest statement available for the discussion.</p>`],
      ["keep-the-figures-separate", "Keep the loan amount separate from a sale estimate", `
        <p>The closure amount is a figure from your lender. Any sale offer depends on the jewellery’s tested purity, eligible weight and buying rate after assessment. If you are looking for help with the steps, use the <a href="/services/release-pledged-gold">Pledged Gold Release service</a> to ask about eligibility and what the team can review.</p>`],
    ],
  }),
];
