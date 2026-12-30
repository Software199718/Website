import { guideCaseSection } from "./guide-case-sections.mjs";
import { articlePracticalExamples } from "./article-practical-examples.mjs";
import { articleSeoExamples } from "./article-seo-examples.mjs";
import { articleSeoAdditions } from "./article-seo-additions.mjs";
import { cityKeywordGuides } from "./city-keyword-guides.mjs";
import { journalQuickGuides } from "./journal-quick-guides.mjs";
import { journalCoverPhotos } from "./journal-cover-photos.mjs";

function article({ keywords, sections, ...post }) {
  const extraSection = articleSeoAdditions[post.slug];
  if (extraSection) sections = [...sections, extraSection];
  const example = articleSeoExamples[post.slug];
  if (example) sections = [...sections, example];
  const practicalExample = articlePracticalExamples[post.slug];
  if (practicalExample) sections = [...sections, practicalExample];
  const guideCase = guideCaseSection(post);
  if (guideCase) sections = [...sections, guideCase];
  return {
    ...post,
    ...(guideCase ? { readMinutes: Math.max(post.readMinutes, 3) } : {}),
    ...journalCoverPhotos[post.slug],
    status: "published",
    publishedAt: post.publishedAt ?? "2026-12-16",
    source: { keywords: keywords.map(keyword => ({ keyword })) },
    headings: sections.map(([id, title]) => ({ id, title })),
    html: sections.map(([id, title, body]) => `<h2 id="${id}">${title}</h2>${body}`).join("\n"),
  };
}

export const editorialPosts = [
  ...cityKeywordGuides.map(article),
  ...journalQuickGuides.map(article),
  article({
  "id": 20983,
  "slug": "how-much-gold-indians-own",
  "title": "How Much Gold Do Indian Households Own?",
  "seoTitle": "How Much Gold Do Indian Households Own?",
  "category": "Gold weights",
  "description": "The World Gold Council estimated that Indian households held more than 25,000 tonnes of gold. That historical estimate cannot tell you how much a.",
  "excerpt": "The World Gold Council estimated that Indian households held more than 25,000 tonnes of gold. That historical estimate cannot tell you how much a typical family owns.",
  "keywords": [
    "average gold per person in india"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What does the household estimate include?",
      "<p>The <a href=\"https://www.gold.org/download/file/18332/Indias-Gold-Market-Reform-and-Growth.pdf\">World Gold Council’s India market report</a> discusses gold held by households. Treat the figure as an estimate of accumulated holdings, not an annual purchase figure or a current inventory.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>For a per-person average, divide the total grams by the population for the same year. For a household average, divide by the number of households. For example, 25,000 tonnes is 25 billion grams. Dividing by a hypothetical 1.4 billion people gives about 17.9 g per person. That illustration says nothing about the median or how much each person owns.</p><p>See <a href=\"/blogs/gold-weight-conversion-chart\">the gold weight chart</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20984,
  "slug": "how-many-grams-of-gold-are-sufficient-for-a-gold-chain",
  "title": "How Many Grams of Gold Do You Need for a Chain?",
  "seoTitle": "How Many Grams of Gold Do You Need for a Chain?",
  "category": "Gold weights",
  "description": "There is no fixed minimum gold weight for a chain. Choose the length, link style and pendant first, then compare the weights of chains with those.",
  "excerpt": "There is no fixed minimum gold weight for a chain. Choose the length, link style and pendant first, then compare the weights of chains with those features.",
  "keywords": [
    "gold chain weight"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "How do you choose a chain weight?",
      "<p>A hollow chain can look as wide as a solid one while using less metal. Ask whether the clasp is included and whether the links can support the pendant you plan to wear.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>A 45 cm chain weighing 9 g averages 0.2 g per cm. A similar 50 cm chain might weigh around 10 g, but the clasp and link spacing can change the result. Weigh the finished piece before paying.</p><p>See <a href=\"/blogs/gold-chain-weight-per-cm\">how to estimate chain weight per centimetre</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20985,
  "slug": "can-minor-sell-gold",
  "title": "Can a Minor Sell or Pawn Gold in India?",
  "seoTitle": "Can a Minor Sell or Pawn Gold in India?",
  "category": "Selling gold",
  "description": "A minor generally cannot enter a binding sale or pawn contract independently in India. If the gold belongs to a child, check who has legal authority.",
  "excerpt": "A minor generally cannot enter a binding sale or pawn contract independently in India. If the gold belongs to a child, check who has legal authority to act for them before arranging a sale.",
  "keywords": [
    "how old do u have to be to pawn something"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What age do you need to be to pawn gold?",
      "<p>Section 11 of the <a href=\"https://www.indiacode.nic.in/bitstream/123456789/2187/2/A187209.pdf\">Indian Contract Act</a> requires contractual capacity, including majority. The usual age of majority is 18. A lender may impose additional eligibility conditions.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>A parent accompanying a child does not by itself establish the right to sell the child’s property. For inherited or gifted jewellery, check the ownership records and obtain legal advice on the guardian’s authority. Ask the buyer or lender about its identification requirements before visiting.</p><p>See <a href=\"/documents\">the documents checklist</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20986,
  "slug": "how-many-grams-is-a-gold-ring",
  "title": "How Many Grams Does a Gold Ring Weigh?",
  "seoTitle": "How Many Grams Does a Gold Ring Weigh?",
  "category": "Gold weights",
  "description": "A gold ring has no standard weight. Size, band width, thickness and stones all affect the reading. Ask for the metal weight separately from the total.",
  "excerpt": "A gold ring has no standard weight. Size, band width, thickness and stones all affect the reading. Ask for the metal weight separately from the total ring weight.",
  "keywords": [
    "gold ring weight"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "How do you compare two rings?",
      "<p>A wide hollow band may weigh less than a narrow solid band. Compare rings in the same size and ask whether a quoted weight includes a setting or gemstone.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>If a ring weighs 5 g and the stone weighs 0.6 g, the remaining metal weighs 4.4 g. At 18K purity that represents 3.3 g of fine gold. For a rate per gram of 18K gold, use 4.4 g instead.</p><p>See <a href=\"/blogs/how-a-stone-changes-a-rings-gold-weight\">how a stone changes gold weight</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20987,
  "slug": "gold-chain-weight-per-cm",
  "title": "Gold Chain Weight per CM: Estimate Grams by Length",
  "seoTitle": "Gold Chain Weight per CM: Estimate Grams by Length",
  "category": "Gold weights",
  "description": "Divide a chain’s weight in grams by its length in centimetres to get grams per cm. Use the result only for chains of similar construction and.",
  "excerpt": "Divide a chain’s weight in grams by its length in centimetres to get grams per cm. Use the result only for chains of similar construction and thickness.",
  "keywords": [
    "gold chain weight per cm"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "How much does one centimetre weigh?",
      "<p>A 50 cm chain weighing 12 g averages 0.24 g per cm. At that average, 55 cm would weigh about 13.2 g. The calculation assumes identical links and includes the clasp in the average.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>If the clasp alone weighs 1 g, the links average 11 ÷ 50 = 0.22 g per cm. With the same clasp, 55 cm would then weigh about 13.1 g. Ask for the actual weight when comparing offers.</p><p>See <a href=\"/blogs/gold-weight-of-a-pendant-with-a-chain\">how to separate a pendant and chain</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20988,
  "slug": "best-time-to-sell-gold-india",
  "title": "Best Time to Sell Gold in India: Is Today Right?",
  "seoTitle": "Best Time to Sell Gold in India: Is Today Right?",
  "category": "Selling gold",
  "description": "There is no reliably best month to sell gold. Compare the amount a buyer will pay today with your target and the date you need the money.",
  "excerpt": "There is no reliably best month to sell gold. Compare the amount a buyer will pay today with your target and the date you need the money.",
  "keywords": [
    "is it right time to sell gold"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "Should you wait for a higher rate?",
      "<p>Check the current buying rate for your purity and ask how long the quote is valid. A price forecast cannot guarantee a higher offer. If you need only part of the value, ask for separate quotes for each piece.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>For 20 g of eligible gold, a ₹100 change per gram moves the estimate by ₹2,000. Compare that possible change with the cost of delaying a payment. Record the final amount after deductions and payment timing.</p><p>See <a href=\"/gold-rate\">today’s indicative rates</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20989,
  "slug": "gold-bangle-price-resale",
  "title": "Gold Bangle Resale Value, Making Charges and Wastage",
  "seoTitle": "Gold Bangle Resale Value, Making Charges and Wastage",
  "category": "Selling gold",
  "description": "A bangle’s resale value depends on tested purity, eligible metal weight and the buying rate. The making charges and wastage percentage on a retail.",
  "excerpt": "A bangle’s resale value depends on tested purity, eligible metal weight and the buying rate. The making charges and wastage percentage on a retail invoice do not establish the resale payment.",
  "keywords": [
    "bangle wastage percentage"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "How is bangle wastage calculated?",
      "<p>If a shop applies 8% wastage to 20 g, the charge is based on an extra 1.6 g. Ask whether the percentage applies to metal weight or value. A billed equivalent of 21.6 g does not mean the bangle weighs 21.6 g.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>Compare the invoice with the actual weight. At an illustrative ₹10,000 per gram, 20 g of eligible metal gives ₹2,00,000 before adjustments. Ask separately about any hinge or spring and the final payment.</p><p>See <a href=\"/blogs/gold-bangle-weight-calculation\">the bangle weight calculation</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20990,
  "slug": "gold-rate-per-sovereign",
  "title": "1 Sovereign Gold Price in India: Cost of 8 Grams",
  "seoTitle": "1 Sovereign Gold Price in India: Cost of 8 Grams",
  "category": "Gold rates",
  "description": "For jewellery sold as 8 g per sovereign, multiply the current gold rate per gram by eight. Check the purity and the stated weight before calculating.",
  "excerpt": "For jewellery sold as 8 g per sovereign, multiply the current gold rate per gram by eight. Check the purity and the stated weight before calculating a coin price.",
  "keywords": [
    "cost of 1 sovereign gold in india"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "How much does one sovereign cost today?",
      "<p>Use the 22K row for 22 carat jewellery. At an illustrative ₹10,000 per gram, one 8 g sovereign is worth ₹80,000. A 24K rate of ₹11,000 per gram would give ₹88,000 for the same weight.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>For a retail purchase, request a breakdown of the metal price and additional charges. For resale, use the buyer’s rate and eligible weight. A sovereign coin can have a different stated weight.</p><p>See <a href=\"/gold-rate\">the current per-gram rates</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20991,
  "slug": "gold-waist-chain-resale-value",
  "title": "Gold Kamarband Weight and Waist Chain Resale Value",
  "seoTitle": "Gold Kamarband Weight and Waist Chain Resale Value",
  "category": "Selling gold",
  "description": "A gold kamarband has no standard weight. Compare the belt length, width and number of strands, then ask how much of its weight is eligible gold.",
  "excerpt": "A gold kamarband has no standard weight. Compare the belt length, width and number of strands, then ask how much of its weight is eligible gold.",
  "keywords": [
    "kamarband gold weight"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "How much gold is in a waist chain?",
      "<p>Ask for the weight of detachable tassels, stones and the fastening separately. A narrow chain and a broad belt of the same length can differ substantially.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>If a 60 g belt has 4 g of non-gold fittings, the estimate uses 56 g at the tested grade. Separate removable sections before asking for individual quotes.</p><p>See <a href=\"/blogs/selling-a-gold-oddiyanam-waist-belt\">the waist belt valuation guide</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20992,
  "slug": "gold-rani-haar-weight-todays-rate-resale-value",
  "title": "Rani Haar Gold Weight, Price and Resale Value",
  "seoTitle": "Rani Haar Gold Weight, Price and Resale Value",
  "category": "Selling gold",
  "description": "There is no fixed average weight for a rani haar. Ask for the weight of each strand and pendant, then check the gold purity and rate for each part.",
  "excerpt": "There is no fixed average weight for a rani haar. Ask for the weight of each strand and pendant, then check the gold purity and rate for each part.",
  "keywords": [
    "average weight of rani haar"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "How do you estimate a rani haar price?",
      "<p>Two 18 g strands and a 9 g pendant make a 45 g necklace. If the pendant contains 3 g of stones, the metal weight is 42 g. Check whether the quoted weight includes the fastening.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>At an illustrative ₹10,000 per gram for the tested grade, 42 g gives ₹4,20,000 before adjustments. If the strands have different purities, calculate each separately.</p><p>See <a href=\"/gold-rate\">today’s indicative gold prices</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20993,
  "slug": "gold-bracelet",
  "title": "How Much Does a Gold Bracelet Weigh?",
  "seoTitle": "How Much Does a Gold Bracelet Weigh?",
  "category": "Gold weights",
  "description": "Gold bracelet weight depends on the wrist size, link construction and clasp. Ask for the weight with and without removable links before comparing two.",
  "excerpt": "Gold bracelet weight depends on the wrist size, link construction and clasp. Ask for the weight with and without removable links before comparing two bracelets.",
  "keywords": [
    "how much does a bracelet weigh"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "How many grams of gold are in a bracelet?",
      "<p>A 12 g bracelet with two removable links weighing 1 g each weighs 10 g after resizing. Keep the links if you want to include them in a later valuation.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>If the remaining bracelet contains a steel spring, ask the buyer to explain any adjustment. A 10 g bracelet with 0.2 g of non-gold parts leaves 9.8 g of eligible metal.</p><p>See <a href=\"/blogs/checking-bracelet-weight-with-extra-links\">the extra-link checklist</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20994,
  "slug": "gold-jhumka",
  "title": "Gold Jhumka Weight: One Earring or a Pair?",
  "seoTitle": "Gold Jhumka Weight: One Earring or a Pair?",
  "category": "Gold weights",
  "description": "Ask whether the jeweller’s jhumka weight is for one earring or both. A pair of 4 g earrings weighs 8 g before any adjustment for stones or other.",
  "excerpt": "Ask whether the jeweller’s jhumka weight is for one earring or both. A pair of 4 g earrings weighs 8 g before any adjustment for stones or other parts.",
  "keywords": [
    "gold jhumka weight"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "How do you weigh gold jhumkas?",
      "<p>Check if the detachable drops and screw backs are included. Weigh both sides separately if one earring was repaired or a backing was replaced.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>If a pair weighs 8 g and the two non-gold drops weigh 0.5 g each, the remaining weight is 7 g. Ask for the tested purity and the rate used for that weight.</p><p>See <a href=\"/blogs/selling-gold-jhumkas-with-removable-drops\">the removable-drop checklist</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20995,
  "slug": "gold-anklet",
  "title": "Gold Anklet and Kolusu Weight in Grams",
  "seoTitle": "Gold Anklet and Kolusu Weight in Grams",
  "category": "Gold weights",
  "description": "Kolusu means anklet. For a gold anklet, check whether the stated weight covers one leg chain or a pair and whether the bells and fasteners are.",
  "excerpt": "Kolusu means anklet. For a gold anklet, check whether the stated weight covers one leg chain or a pair and whether the bells and fasteners are included.",
  "keywords": [
    "average kolusu weight"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "How much does a pair of anklets weigh?",
      "<p>There is no single average that applies to all designs. Two 12 g anklets weigh 24 g together. A quote for 12 g per pair would instead mean 6 g each if both weigh the same.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>Check the metal before using a gold rate. If the pair includes non-gold bells, ask for the eligible weight after testing.</p><p>See <a href=\"/blogs/selling-a-gold-anklet-with-bells\">the anklet valuation checklist</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20996,
  "slug": "130-gram-gold-price-today",
  "title": "130 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "130 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 130 to estimate the price of 130 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 130 to estimate the price of 130 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "130 গ্রাম সোনার দাম"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 130 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 13. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 130 g would cost ₹13,00,000 and ₹14,30,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>A 130 g lot of 22K jewellery includes 10 g of stones. Use 120 g for the metal calculation. At the example rate that gives ₹12,00,000. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20997,
  "slug": "84-gram-gold-price-today",
  "title": "84 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "84 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 84 to estimate the price of 84 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 84 to estimate the price of 84 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "84 gram gold price in india"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 84 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 8.4. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 84 g would cost ₹8,40,000 and ₹9,24,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>84 g describes weight. Carat describes purity. For a bill listing 80 g of 22K jewellery and 4 g of 24K gold, add ₹8,00,000 and ₹44,000 at the example rates. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20998,
  "slug": "36-gram-gold-price-today",
  "title": "36 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "36 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 36 to estimate the price of 36 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 36 to estimate the price of 36 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "36 gram gold price 22 carat"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 36 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 3.6. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 36 g would cost ₹3,60,000 and ₹3,96,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>Check the decimal point. At ₹10,000 per gram, 36 g costs ₹3,60,000 while 3.6 g costs ₹36,000. A misplaced decimal changes the result tenfold. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 20999,
  "slug": "190-gram-gold-price-today",
  "title": "190 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "190 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 190 to estimate the price of 190 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 190 to estimate the price of 190 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "190g gold price"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 190 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 19. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 190 g would cost ₹19,00,000 and ₹20,90,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>For a 190 g invoice quoted in kilograms, use 0.19 kg. If the quote is per 10 g, multiply by 19. A ₹1,00,000 rate per 10 g gives ₹19,00,000. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 21000,
  "slug": "96-gram-gold-price-today",
  "title": "96 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "96 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 96 to estimate the price of 96 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 96 to estimate the price of 96 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "96 gram gold price"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 96 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 9.6. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 96 g would cost ₹9,60,000 and ₹10,56,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>At 8 g per pavan, 96 g equals 12 pavan. If a jeweller quotes ₹80,000 per pavan for 22K, the equivalent total is ₹9,60,000. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 21001,
  "slug": "280-gram-gold-price-today",
  "title": "280 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "280 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 280 to estimate the price of 280 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 280 to estimate the price of 280 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "280 gram sona kitne ka hai"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 280 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 28. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 280 g would cost ₹28,00,000 and ₹30,80,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>A 280 g set may include a 100 g necklace and 180 g of bangles. If you keep the necklace, use only the 180 g bangle weight. At the example 22K rate this gives ₹18,00,000. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 21002,
  "slug": "17-gram-gold-price-today",
  "title": "17 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "17 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 17 to estimate the price of 17 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 17 to estimate the price of 17 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "17 gram gold price 22 carat"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 17 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 1.7. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 17 g would cost ₹1,70,000 and ₹1,87,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>Two 8 g bangles and a 1 g ring total 17 g. At the sample 22K rate the bangles account for ₹1,60,000 and the ring adds ₹10,000. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 21003,
  "slug": "34-gram-gold-price-today",
  "title": "34 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "34 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 34 to estimate the price of 34 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 34 to estimate the price of 34 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "34 gram gold price"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 34 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 3.4. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 34 g would cost ₹3,40,000 and ₹3,74,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>If a pair of bangles weighs 34 g together, each averages 17 g. At the example 22K rate, a quote of ₹1,70,000 per bangle gives ₹3,40,000 for both. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 21004,
  "slug": "55-gram-gold-price-today",
  "title": "55 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "55 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 55 to estimate the price of 55 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 55 to estimate the price of 55 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "55 gm gold price"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 55 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 5.5. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 55 g would cost ₹5,50,000 and ₹6,05,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>A 55 g chain with a 5 g removable pendant leaves 50 g of chain. At the sample 22K rate the chain alone gives ₹5,00,000. Ask whether the buyer included the pendant. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 21005,
  "slug": "45-gram-gold-price-today",
  "title": "45 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "45 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 45 to estimate the price of 45 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 45 to estimate the price of 45 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "45 gm gold price"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 45 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 4.5. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 45 g would cost ₹4,50,000 and ₹4,95,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>A 45 g necklace quoted at ₹1,00,000 per 10 g uses 4.5 units. At the example 22K rate the estimate is ₹4,50,000. Rounding down to four units would omit 5 g. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 21006,
  "slug": "27-gram-gold-price-today",
  "title": "27 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "27 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 27 to estimate the price of 27 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 27 to estimate the price of 27 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "27 gram gold price"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 27 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 2.7. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 27 g would cost ₹2,70,000 and ₹2,97,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>If a 27 g set contains 24 g of 22K and 3 g of 24K, add ₹2,40,000 and ₹33,000 at the illustrative rates. The combined estimate is ₹2,73,000. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),
  article({
  "id": 21007,
  "slug": "75-gram-gold-price-today",
  "title": "75 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "75 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Multiply today’s rate per gram by 75 to estimate the price of 75 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "excerpt": "Multiply today’s rate per gram by 75 to estimate the price of 75 grams of gold. Choose the 22K or 24K rate that matches the purity of the gold.",
  "keywords": [
    "75 gram gold price 22 carat"
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "sections": [
    [
      "answer",
      "What is the price of 75 grams of gold?",
      "<p>Check <a href=\"/gold-rate\">today’s gold rate</a> first. For a quote per 10 g, multiply by 7.5. At illustrative rates of ₹10,000 per gram for 22K and ₹11,000 for 24K, 75 g would cost ₹7,50,000 and ₹8,25,000 respectively. Replace these example rates with the current quote.</p>"
    ],
    [
      "example",
      "What to check in practice",
      "<p>A 75 g set weighs 7.5 units of 10 g. At the example 22K rate the estimate is ₹7,50,000. With a 5 g non-gold fitting, the eligible weight falls to 70 g and the estimate to ₹7,00,000. For resale, ask for the tested purity, eligible weight and final payment after adjustments.</p><p>See <a href=\"/gold-rate-calculation\">the gold calculator</a> for more details.</p>"
    ]
  ]
}),

  article({
  "id": 20973,
  "slug": "gold-thali-chain-resale-value",
  "title": "Thali Chain Weight in Grams and Resale Value",
  "seoTitle": "Thali Chain Weight in Grams and Resale Value",
  "category": "Selling gold",
  "description": "How many grams should a thali chain weigh? Compare poun and gram weights, separate the pendant and estimate the resale value of the gold.",
  "excerpt": "There is no single normal thali chain weight. A thin chain and a wide chain of the same length can weigh very different amounts. Check whether the weight includes the thali pendant. If your jeweller uses 8 grams per poun, 2 poun equals 16 grams.",
  "keywords": [
    "normal thali chain weight",
    "how many grams thali chain should be",
    "thali how many grams",
    "thali chain weight"
  ],
  "sections": [
    [
      "chain-weight",
      "How many grams should a thali chain be?",
      "<p>For daily wear, try the chain with the pendant attached. Ask the jeweller whether the links and clasp can support that pendant. Compare the weight of the chain alone at the length you want. A hollow link can weigh less than a solid link of the same width.</p><p>At 8 g per poun, 1, 2 and 3 poun equal 8, 16 and 24 g. These are conversions, not recommended weights. See the <a href=\"/blogs/gold-weight-conversion-chart\">poun and sovereign conversion chart</a>.</p>"
    ],
    [
      "pendant-weight",
      "Does the thali weight include the chain?",
      "<p>Check the invoice for separate entries. A 16 g chain and a 4 g pendant weigh 20 g together. If the invoice says 16 g including the pendant, adding another 4 g would count it twice. Ask for each piece to be weighed separately if it detaches easily.</p>"
    ],
    [
      "resale-value",
      "How much can you get for a thali chain?",
      "<p>Ask for the tested purity and eligible weight of each piece. If a 20 g set includes 1 g of non-gold material, the eligible weight is 19 g. At an illustrative ₹10,000 per gram for the tested grade, that gives ₹1,90,000 before adjustments. If the pendant and chain test differently, use separate rates.</p><p>Check <a href=\"/gold-rate\">today’s indicative rates</a> and ask how the buyer treats <a href=\"/blogs/selling-a-gold-mangalsutra-with-black-beads\">black beads and other fittings</a>.</p>"
    ]
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale"
}),
  article({
  "id": 20974,
  "slug": "300-gram-gold-price-today",
  "title": "300 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "300 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Calculate today’s 300 gram gold price in India using the 22 carat or 24 carat rate per gram. See a worked example and check the weight before selling.",
  "excerpt": "To find today’s price for 300 grams of gold, multiply the current rate per gram by 300. Use the 22 carat rate for 22K gold and the 24 carat rate for 24K gold. A buyer’s offer depends on the tested purity and eligible weight.",
  "keywords": [
    "300 gram gold price in india",
    "300 gram gold price",
    "300 gm gold price"
  ],
  "sections": [
    [
      "today-rate",
      "How much is 300 grams of gold today?",
      "<p>Open <a href=\"/gold-rate\">today’s gold rates</a> and choose the row for your purity. For a quote per 10 grams, multiply by 30. The example below uses round numbers to show the calculation. Replace them with the current rates.</p><table><caption>Illustrative price for 300 g</caption><thead><tr><th scope=\"col\">Grade</th><th scope=\"col\">Example per gram</th><th scope=\"col\">Total</th></tr></thead><tbody><tr><td>22K</td><td>₹10,000</td><td>₹30,00,000</td></tr><tr><td>24K</td><td>₹11,000</td><td>₹33,00,000</td></tr></tbody></table>"
    ],
    [
      "worked-example",
      "Checking a 300 g quote",
      "<p>A 300 g collection contains 180 g of 22K jewellery and 120 g of 24K bars. At the example rates, the two amounts are ₹18,00,000 and ₹13,20,000. Add them for ₹31,20,000. Using the 24K rate for all 300 g would overstate the value.</p>"
    ],
    [
      "selling-price",
      "What will a buyer pay?",
      "<p>Ask for the weight used, the purity reading and the rate for that grade. If the rate already applies to 22K gold, do not apply the purity percentage again. Compare the final amount after any deductions. Use the <a href=\"/gold-rate-calculation\">gold calculator</a> to check your estimate.</p>"
    ]
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale"
}),
  article({
  "id": 20975,
  "slug": "35-gram-gold-price-today",
  "title": "35 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "35 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Calculate today’s 35 gram gold price in India using the 22 carat or 24 carat rate per gram. See a worked example and check the weight before selling.",
  "excerpt": "To find today’s price for 35 grams of gold, multiply the current rate per gram by 35. Use the 22 carat rate for 22K gold and the 24 carat rate for 24K gold. A buyer’s offer depends on the tested purity and eligible weight.",
  "keywords": [
    "35 gram gold price 22 carat",
    "35 gram gold price",
    "35 gm gold price"
  ],
  "sections": [
    [
      "today-rate",
      "How much is 35 grams of gold today?",
      "<p>Open <a href=\"/gold-rate\">today’s gold rates</a> and choose the row for your purity. For a quote per 10 grams, multiply by 3.5. The example below uses round numbers to show the calculation. Replace them with the current rates.</p><table><caption>Illustrative price for 35 g</caption><thead><tr><th scope=\"col\">Grade</th><th scope=\"col\">Example per gram</th><th scope=\"col\">Total</th></tr></thead><tbody><tr><td>22K</td><td>₹10,000</td><td>₹3,50,000</td></tr><tr><td>24K</td><td>₹11,000</td><td>₹3,85,000</td></tr></tbody></table>"
    ],
    [
      "worked-example",
      "Checking a 35 g quote",
      "<p>A 35 g necklace includes 2 g of stones. If the remaining 33 g tests as 22K, the example value is ₹3,30,000. Ask for the stone weight on the valuation sheet before comparing the offer with the 35 g figure.</p>"
    ],
    [
      "selling-price",
      "What will a buyer pay?",
      "<p>Ask for the weight used, the purity reading and the rate for that grade. If the rate already applies to 22K gold, do not apply the purity percentage again. Compare the final amount after any deductions. Use the <a href=\"/gold-rate-calculation\">gold calculator</a> to check your estimate.</p>"
    ]
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale"
}),
  article({
  "id": 20976,
  "slug": "33-gram-gold-price-today",
  "title": "33 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "33 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Calculate today’s 33 gram gold price in India using the 22 carat or 24 carat rate per gram. See a worked example and check the weight before selling.",
  "excerpt": "To find today’s price for 33 grams of gold, multiply the current rate per gram by 33. Use the 22 carat rate for 22K gold and the 24 carat rate for 24K gold. A buyer’s offer depends on the tested purity and eligible weight.",
  "keywords": [
    "33 grams gold price",
    "33 gram gold price",
    "33 gm gold price"
  ],
  "sections": [
    [
      "today-rate",
      "How much is 33 grams of gold today?",
      "<p>Open <a href=\"/gold-rate\">today’s gold rates</a> and choose the row for your purity. For a quote per 10 grams, multiply by 3.3. The example below uses round numbers to show the calculation. Replace them with the current rates.</p><table><caption>Illustrative price for 33 g</caption><thead><tr><th scope=\"col\">Grade</th><th scope=\"col\">Example per gram</th><th scope=\"col\">Total</th></tr></thead><tbody><tr><td>22K</td><td>₹10,000</td><td>₹3,30,000</td></tr><tr><td>24K</td><td>₹11,000</td><td>₹3,63,000</td></tr></tbody></table>"
    ],
    [
      "worked-example",
      "Checking a 33 g quote",
      "<p>A pair of bangles weighs 16.5 g each. Together they weigh 33 g. At the example 22K rate, each is worth ₹1,65,000 before adjustments. Check whether the quote is for one bangle or both.</p>"
    ],
    [
      "selling-price",
      "What will a buyer pay?",
      "<p>Ask for the weight used, the purity reading and the rate for that grade. If the rate already applies to 22K gold, do not apply the purity percentage again. Compare the final amount after any deductions. Use the <a href=\"/gold-rate-calculation\">gold calculator</a> to check your estimate.</p>"
    ]
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale"
}),
  article({
  "id": 20977,
  "slug": "13-gram-gold-price-today",
  "title": "13 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "13 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Calculate today’s 13 gram gold price in India using the 22 carat or 24 carat rate per gram. See a worked example and check the weight before selling.",
  "excerpt": "To find today’s price for 13 grams of gold, multiply the current rate per gram by 13. Use the 22 carat rate for 22K gold and the 24 carat rate for 24K gold. A buyer’s offer depends on the tested purity and eligible weight.",
  "keywords": [
    "13 gram gold price in india",
    "13 gram gold price",
    "13 gm gold price"
  ],
  "sections": [
    [
      "today-rate",
      "How much is 13 grams of gold today?",
      "<p>Open <a href=\"/gold-rate\">today’s gold rates</a> and choose the row for your purity. For a quote per 10 grams, multiply by 1.3. The example below uses round numbers to show the calculation. Replace them with the current rates.</p><table><caption>Illustrative price for 13 g</caption><thead><tr><th scope=\"col\">Grade</th><th scope=\"col\">Example per gram</th><th scope=\"col\">Total</th></tr></thead><tbody><tr><td>22K</td><td>₹10,000</td><td>₹1,30,000</td></tr><tr><td>24K</td><td>₹11,000</td><td>₹1,43,000</td></tr></tbody></table>"
    ],
    [
      "worked-example",
      "Checking a 13 g quote",
      "<p>A 13 g chain is listed as 1 pavan plus 5 g on a bill using 8 g per pavan. The two entries total 13 g. At the example 22K rate the extra 5 g accounts for ₹50,000 of the total.</p>"
    ],
    [
      "selling-price",
      "What will a buyer pay?",
      "<p>Ask for the weight used, the purity reading and the rate for that grade. If the rate already applies to 22K gold, do not apply the purity percentage again. Compare the final amount after any deductions. Use the <a href=\"/gold-rate-calculation\">gold calculator</a> to check your estimate.</p>"
    ]
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale"
}),
  article({
  "id": 20978,
  "slug": "38-gram-gold-price-today",
  "title": "38 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "38 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Calculate today’s 38 gram gold price in India using the 22 carat or 24 carat rate per gram. See a worked example and check the weight before selling.",
  "excerpt": "To find today’s price for 38 grams of gold, multiply the current rate per gram by 38. Use the 22 carat rate for 22K gold and the 24 carat rate for 24K gold. A buyer’s offer depends on the tested purity and eligible weight.",
  "keywords": [
    "38 gram 22 carat gold price",
    "38 gram gold price",
    "38 gm gold price"
  ],
  "sections": [
    [
      "today-rate",
      "How much is 38 grams of gold today?",
      "<p>Open <a href=\"/gold-rate\">today’s gold rates</a> and choose the row for your purity. For a quote per 10 grams, multiply by 3.8. The example below uses round numbers to show the calculation. Replace them with the current rates.</p><table><caption>Illustrative price for 38 g</caption><thead><tr><th scope=\"col\">Grade</th><th scope=\"col\">Example per gram</th><th scope=\"col\">Total</th></tr></thead><tbody><tr><td>22K</td><td>₹10,000</td><td>₹3,80,000</td></tr><tr><td>24K</td><td>₹11,000</td><td>₹4,18,000</td></tr></tbody></table>"
    ],
    [
      "worked-example",
      "Checking a 38 g quote",
      "<p>A 38 g set includes a 30 g chain and an 8 g pendant. If both test as 22K, the example values are ₹3,00,000 and ₹80,000. If the pendant has a different purity, ask for a separate rate for it.</p>"
    ],
    [
      "selling-price",
      "What will a buyer pay?",
      "<p>Ask for the weight used, the purity reading and the rate for that grade. If the rate already applies to 22K gold, do not apply the purity percentage again. Compare the final amount after any deductions. Use the <a href=\"/gold-rate-calculation\">gold calculator</a> to check your estimate.</p>"
    ]
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale"
}),
  article({
  "id": 20979,
  "slug": "125-gram-gold-price-today",
  "title": "125 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "125 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Calculate today’s 125 gram gold price in India using the 22 carat or 24 carat rate per gram. See a worked example and check the weight before selling.",
  "excerpt": "To find today’s price for 125 grams of gold, multiply the current rate per gram by 125. Use the 22 carat rate for 22K gold and the 24 carat rate for 24K gold. A buyer’s offer depends on the tested purity and eligible weight.",
  "keywords": [
    "125 gram gold price",
    "125 gram gold price",
    "125 gm gold price"
  ],
  "sections": [
    [
      "today-rate",
      "How much is 125 grams of gold today?",
      "<p>Open <a href=\"/gold-rate\">today’s gold rates</a> and choose the row for your purity. For a quote per 10 grams, multiply by 12.5. The example below uses round numbers to show the calculation. Replace them with the current rates.</p><table><caption>Illustrative price for 125 g</caption><thead><tr><th scope=\"col\">Grade</th><th scope=\"col\">Example per gram</th><th scope=\"col\">Total</th></tr></thead><tbody><tr><td>22K</td><td>₹10,000</td><td>₹12,50,000</td></tr><tr><td>24K</td><td>₹11,000</td><td>₹13,75,000</td></tr></tbody></table>"
    ],
    [
      "worked-example",
      "Checking a 125 g quote",
      "<p>An invoice shows 0.125 kg of gold. Multiply by 1,000 to get 125 g. If a buyer quotes per 10 g, multiply that figure by 12.5. At ₹1,00,000 per 10 g of 22K gold, this gives ₹12,50,000.</p>"
    ],
    [
      "selling-price",
      "What will a buyer pay?",
      "<p>Ask for the weight used, the purity reading and the rate for that grade. If the rate already applies to 22K gold, do not apply the purity percentage again. Compare the final amount after any deductions. Use the <a href=\"/gold-rate-calculation\">gold calculator</a> to check your estimate.</p>"
    ]
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale"
}),
  article({
  "id": 20980,
  "slug": "90-gram-gold-price-today",
  "title": "90 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "90 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Calculate today’s 90 gram gold price in India using the 22 carat or 24 carat rate per gram. See a worked example and check the weight before selling.",
  "excerpt": "To find today’s price for 90 grams of gold, multiply the current rate per gram by 90. Use the 22 carat rate for 22K gold and the 24 carat rate for 24K gold. A buyer’s offer depends on the tested purity and eligible weight.",
  "keywords": [
    "90 gram gold price",
    "90 gram gold price",
    "90 gm gold price"
  ],
  "sections": [
    [
      "today-rate",
      "How much is 90 grams of gold today?",
      "<p>Open <a href=\"/gold-rate\">today’s gold rates</a> and choose the row for your purity. For a quote per 10 grams, multiply by 9. The example below uses round numbers to show the calculation. Replace them with the current rates.</p><table><caption>Illustrative price for 90 g</caption><thead><tr><th scope=\"col\">Grade</th><th scope=\"col\">Example per gram</th><th scope=\"col\">Total</th></tr></thead><tbody><tr><td>22K</td><td>₹10,000</td><td>₹9,00,000</td></tr><tr><td>24K</td><td>₹11,000</td><td>₹9,90,000</td></tr></tbody></table>"
    ],
    [
      "worked-example",
      "Checking a 90 g quote",
      "<p>Three 30 g pieces total 90 g. If you sell only two, use 60 g for the estimate. At the example 22K rate that gives ₹6,00,000, leaving the third piece out of the calculation.</p>"
    ],
    [
      "selling-price",
      "What will a buyer pay?",
      "<p>Ask for the weight used, the purity reading and the rate for that grade. If the rate already applies to 22K gold, do not apply the purity percentage again. Compare the final amount after any deductions. Use the <a href=\"/gold-rate-calculation\">gold calculator</a> to check your estimate.</p>"
    ]
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale"
}),
  article({
  "id": 20981,
  "slug": "16-gram-gold-price-today",
  "title": "16 Gram Gold Price Today in India: 22K and 24K",
  "seoTitle": "16 Gram Gold Price Today in India: 22K and 24K",
  "category": "Gold rates",
  "description": "Calculate today’s 16 gram gold price in India using the 22 carat or 24 carat rate per gram. See a worked example and check the weight before selling.",
  "excerpt": "To find today’s price for 16 grams of gold, multiply the current rate per gram by 16. Use the 22 carat rate for 22K gold and the 24 carat rate for 24K gold. A buyer’s offer depends on the tested purity and eligible weight.",
  "keywords": [
    "16 gram gold price 22 carat",
    "16 gram gold price",
    "16 gm gold price"
  ],
  "sections": [
    [
      "today-rate",
      "How much is 16 grams of gold today?",
      "<p>Open <a href=\"/gold-rate\">today’s gold rates</a> and choose the row for your purity. For a quote per 10 grams, multiply by 1.6. The example below uses round numbers to show the calculation. Replace them with the current rates.</p><table><caption>Illustrative price for 16 g</caption><thead><tr><th scope=\"col\">Grade</th><th scope=\"col\">Example per gram</th><th scope=\"col\">Total</th></tr></thead><tbody><tr><td>22K</td><td>₹10,000</td><td>₹1,60,000</td></tr><tr><td>24K</td><td>₹11,000</td><td>₹1,76,000</td></tr></tbody></table>"
    ],
    [
      "worked-example",
      "Checking a 16 g quote",
      "<p>Two pavan equal 16 g when the bill uses 8 g per pavan. At the example 22K rate, one pavan is worth ₹80,000 and two are worth ₹1,60,000. If the bill says two tola, check the unit before using this calculation.</p>"
    ],
    [
      "selling-price",
      "What will a buyer pay?",
      "<p>Ask for the weight used, the purity reading and the rate for that grade. If the rate already applies to 22K gold, do not apply the purity percentage again. Compare the final amount after any deductions. Use the <a href=\"/gold-rate-calculation\">gold calculator</a> to check your estimate.</p>"
    ]
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale"
}),
  article({
  "id": 20982,
  "slug": "gold-price-per-ratti",
  "title": "1 Ratti Gold Price in India: Ratti to Gram Conversion",
  "seoTitle": "1 Ratti Gold Price in India: Ratti to Gram Conversion",
  "category": "Gold rates",
  "description": "Convert 1 ratti to grams using the weight on your bill. Calculate the gold price per ratti from today’s per-gram rate and check the unit before selling.",
  "excerpt": "The price of 1 ratti of gold depends on how many grams your jeweller assigns to a ratti. If the bill uses 96 ratti per 11.6638 g tola, 1 ratti is about 0.1215 g. Multiply that weight by the current rate per gram for the same purity.",
  "keywords": [
    "1 ratti gold price",
    "1 ratti gold price in india",
    "1 ratti into gram",
    "ratti to gram"
  ],
  "sections": [
    [
      "ratti-grams",
      "How many grams is 1 ratti?",
      "<p>Under the 96-ratti convention, divide 11.6638 by 96 to get about 0.1215 g. For 8 ratti, that gives about 0.972 g. Ask for the conversion printed on your bill because traditional units can vary. See the <a href=\"/blogs/tola-to-gram-converter\">tola conversion guide</a>.</p>"
    ],
    [
      "ratti-price",
      "How to calculate the price of 1 ratti today",
      "<p>Check <a href=\"/gold-rate\">today’s gold rates</a>. At an illustrative ₹10,000 per gram of 22K gold, 0.1215 g is worth about ₹1,215. If your bill uses 0.125 g per ratti, the same rate gives ₹1,250. Keep the full weight until the final calculation.</p>"
    ],
    [
      "stone-weight",
      "Does the ratti figure describe gold or a gemstone?",
      "<p>On a ring invoice, ratti may describe the stone. Ask for the metal weight in grams separately. Use the tested gold purity and eligible metal weight for a <a href=\"/gold-rate-calculation\">resale estimate</a>.</p>"
    ]
  ],
  "publishedAt": "2026-12-28",
  "readMinutes": 2,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale"
}),

  article({
  "id": 20972,
  "slug": "875-gold-21k-hallmark",
  "title": "875 Gold Means 21K: Purity, Stamp and BIS Hallmark",
  "seoTitle": "875 Gold Means 21K: Purity, Stamp and BIS Hallmark",
  "category": "Gold purity",
  "publishedAt": "2026-12-28",
  "description": "What does 875 mean on gold? Learn why it denotes 21K or 87.5% purity, how it differs from 916 gold and how to check a jewellery stamp in India.",
  "excerpt": "On gold jewellery, 875 means 87.5% gold by weight, equivalent to 21 carats (21K). The number alone cannot prove that the piece is genuine or that it carries an Indian BIS hallmark.",
  "readMinutes": 3,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "keywords": [
    "875 gold means",
    "875 gold meaning",
    "875 hallmark gold",
    "875 हॉलमार्क सोना",
    "875 gold stamp",
    "21K gold purity"
  ],
  "sections": [
    [
      "875-meaning",
      "What does 875 mean on gold?",
      "<p>Fineness tells you how many parts out of 1,000 are gold. Divide 875 by 1,000 and multiply by 24 to get 21 carats. The remaining 12.5% consists of other metals.</p><p lang=\"hi\">सोने पर 875 का मतलब है 87.5% शुद्धता, यानी 21 कैरेट। केवल 875 की मुहर से सोने की असलियत या BIS हॉलमार्क की पुष्टि नहीं होती।</p>"
    ],
    [
      "bis-check",
      "Is 875 a BIS hallmark in India?",
      "<p>India’s <a href=\"https://www.services.bis.gov.in/tmp/tbl5_2024-11-10_1124.pdf\">BIS summary of gold grades</a> lists 20K (833) and 22K (916), but does not list 21K (875). A piece bought abroad may carry a different marking system. Check the invoice for the metal, purity and country of purchase.</p><p>For a modern Indian HUID hallmark, look for the BIS logo, the purity mark and the six-character HUID. Use Verify HUID in the BIS Care app and compare the record with the item. If you see only 875, ask for a purity test. Read more about <a href=\"/blogs/gold-hallmark-on-an-imported-jewellery-piece\">marks on imported jewellery</a>.</p>"
    ],
    [
      "compare-purity",
      "How does 875 gold compare with 916 gold?",
      "<p>At the same metal weight, 875 gold contains less fine gold than 916 gold. For example, 10 grams of 875 alloy contains 8.75 grams of fine gold. The same weight of 916 alloy contains 9.16 grams, a difference of 0.41 grams.</p><p>If a ring weighs 10 grams including a 1 gram stone, the metal weighs 9 grams. At verified 875 purity, that gives 9 × 0.875 = 7.875 grams of fine gold. Ask the buyer to explain the tested purity and the weight used in the offer.</p>"
    ],
    [
      "selling-875",
      "How do you estimate the value of 21K gold?",
      "<p>Check <a href=\"/gold-rate\">today’s indicative gold rates</a> and ask which purity the buyer’s rate covers. If the quote is already per gram of 21K gold, multiply it by the eligible metal weight. Applying 87.5% again would count the purity twice.</p><p>For a rate quoted per gram of pure gold, use the fine gold weight instead. Ask for the final offer and any adjustments after testing. See <a href=\"/how-it-works\">how Aryan Gold Buyers assesses jewellery</a>.</p>"
    ]
  ]
}),
  article({
  "id": 20971,
  "slug": "how-to-sell-digital-gold",
  "title": "How to Sell Digital Gold for Cash or Redeem It for Bars",
  "seoTitle": "How to Sell Digital Gold for Cash or Redeem It for Bars",
  "category": "Selling gold",
  "publishedAt": "2026-12-28",
  "description": "See how to sell digital gold on Paytm or Tanishq, check the payout after charges and compare cash with delivery of a gold coin or bar.",
  "excerpt": "To sell digital gold for cash, open the account where you bought it, select Sell and check the final payout and bank details before confirming. To receive a coin or bar, look for physical redemption and compare the minimum weight and delivery costs first.",
  "readMinutes": 3,
  "image": "/valuation-weight.webp",
  "imageAlt": "Gold chains on a digital scale",
  "keywords": [
    "sell digital gold",
    "how to sell digital gold in Paytm",
    "how to redeem digital gold for cash",
    "convert digital gold to bars",
    "how to sell Tanishq digital gold"
  ],
  "sections": [
      ["related-question", "What does a digital gold buyback policy cover?", "<p>Check the provider’s eligible balance, minimum sale, rate validity and payment conditions. For Paytm, compare the displayed sale proceeds with the gross amount and review any charges before confirming.</p>"],
    [
      "paytm-sale",
      "How to sell digital gold in Paytm",
      "<p>Open Gold in Paytm and check which provider holds your balance. Select Sell for the eligible holding and enter the amount or weight. If you bought through MMTC-PAMP, check the instructions for your account in <a href=\"https://paytm.com/company/terms-and-conditions\">Paytm’s gold terms</a>, which describe ZariVault’s role for earlier purchases.</p><p>Review the live sell rate, any deductions and the destination account. Complete any verification requested in the app. Confirm only when the details match, then save the transaction reference and check the payment status.</p>"
    ],
    [
      "selling-charges",
      "What are the Paytm gold selling charges?",
      "<p>Check the quote for a separate fee and compare the buy and sell rates for the same weight at the same time. The difference between those rates is the spread. A sale can return less than the purchase cost even when the quote shows no separate fee.</p><p>For example, if the app offers ₹8,000 per gram for 0.5 g, the gross value is ₹4,000. If the final payout is ₹3,980, ask what accounts for the ₹20 difference. These figures illustrate the calculation. Use the actual sale preview for your account.</p>"
    ],
    [
      "tanishq-sale",
      "How to sell Tanishq digital gold",
      "<p>Sign in with the mobile number linked to your purchase and open <a href=\"https://www.tanishq.co.in/digigold/sell?lang=en_IN\">Tanishq’s Digital Gold Sell page</a>. Check the eligible balance and current minimum, enter the amount and review the payment details. If only part of your balance is available, check the purchase dates and eligibility before trying again.</p>"
    ],
    [
      "physical-redemption",
      "How to redeem digital gold for a coin or bar",
      "<p>Choose delivery or physical redemption if your provider offers it. Select the coin or bar, check the weight required and confirm that delivery is available to your PIN code. Compare the total for minting, packaging, delivery and applicable taxes before placing the order.</p><p>If you hold 0.8 g and the smallest available bar is 1 g, check whether you can add the missing 0.2 g and what that costs. If your goal is cash, compare the direct payout with what a physical buyer would pay after those extra costs. See how <a href=\"/blogs/digital-gold-selling-price-vs-physical-gold\">digital and physical gold prices differ</a>.</p><p>Use your provider to sell the digital balance. For jewellery you already own, see <a href=\"/services/sell-gold\">how Aryan assesses physical gold</a>.</p>"
    ]
  ]
}),
  article({
    id: 20970,
    slug: "sell-gold-in-mysore",
    title: "Gold Buyers in Mysore: How to Compare Offers in Mysuru",
    seoTitle: "Gold Buyers in Mysore: How to Sell Old Gold in Mysuru",
    category: "Selling gold",
    publishedAt: "2026-12-28",
    description: "Selling old gold in Mysore? Compare local buyers by tested purity, net weight, fees and payment timing. Use a worked example to check your offer.",
    excerpt: "To sell gold in Mysore (Mysuru), ask two local buyers for written offers on the same jewellery. Compare the amount you would receive after deductions. Aryan Gold Buyers currently lists branches in Bengaluru, Chennai and Hosur. Check the branch directory before planning a visit.",
    readMinutes: 2,
    image: "/valuation-weight.webp",
    imageAlt: "Gold chains on a digital scale",
    keywords: ["gold buyers in Mysore", "sell gold in Mysore", "where to sell gold for cash", "old gold buyers in Mysuru"],
    sections: [
      ["call-before-visiting", "What to ask a gold buyer in Mysore before visiting", `
        <p>Call the shop and describe the items you want to sell. Ask whether it buys old jewellery outright, whether you can watch the purity test and whether there is a fee if you decline the offer. Confirm the address and hours before travelling. If you have a coin or a damaged piece, check whether the shop accepts it.</p>
        <p>Bring the pieces and any available purchase records. Ask which identification documents the buyer requires. If you are considering a visit to Aryan, check the <a href="/branches">current branch directory</a> and <a href="/documents">documents checklist</a> first.</p>`],
      ["compare-quotes", "Compare the final amount for the same jewellery", `
        <p>Suppose two buyers both assess 10 g of eligible 22K gold. These example rates illustrate the comparison. They are not current quotes.</p>
        <table><caption>Example offers for the same 10 g piece</caption><thead><tr><th scope="col">Buyer</th><th scope="col">Rate per gram</th><th scope="col">Fees</th><th scope="col">You receive</th></tr></thead><tbody><tr><th scope="row">A</th><td>₹10,000</td><td>₹1,500</td><td>₹98,500</td></tr><tr><th scope="row">B</th><td>₹9,900</td><td>₹0</td><td>₹99,000</td></tr></tbody></table>
        <p>Buyer B pays ₹500 more despite quoting a lower rate. If the buyers disagree about weight or purity, ask each to show the calculation and explain how stones, clasps or other materials were treated. Use the <a href="/gold-rate-calculation">gold value calculator</a> to check the arithmetic.</p>`],
      ["payment", "Can you sell gold for cash in Mysore?", `
        <p>Ask the buyer which payment methods are available for your transaction and when the money will reach you. A cash offer may mean an outright sale rather than credit towards new jewellery. Confirm the payment method, final amount and receipt before handing over the piece. If you want to visit an Aryan branch outside Mysuru, review <a href="/services/sell-gold">how Aryan evaluates old gold</a> before travelling.</p>`],
    ],
  }),
  article({
    id: 20969,
    slug: "69-gram-gold-price-today",
    title: "69 Gram Gold Price Today in India: 24K, 22K and 18K",
    seoTitle: "69 Gram Gold Price Today in India: 24K, 22K and 18K",
    category: "Gold weights",
    publishedAt: "2026-12-28",
    description: "Check the price of 69 grams of gold in India using Aryan’s latest rates for 24K, 22K and 18K. See how stones and purity affect a resale estimate.",
    excerpt: "To estimate the price of 69 grams of gold, multiply the rate per gram for the tested purity by 69. The table uses Aryan Gold Buyers’ latest published rates. If your jewellery includes stones or other materials, use the net gold weight instead.",
    readMinutes: 2,
    image: "/buy-gold-bars.webp",
    imageAlt: "Gold bars on green velvet",
    keywords: ["69 gram gold price", "69 gram gold price in India", "69 gram gold price today", "69 ग्राम सोने की कीमत"],
    sections: [
      ["price-in-hindi", "69 ग्राम सोने की कीमत कैसे निकालें?", `
        <p lang="hi">अगर सोने का शुद्ध वजन 69 ग्राम है, तो उसकी कैरेट के अनुसार प्रति ग्राम भाव को 69 से गुणा करें। ऊपर दी गई तालिका में 24, 22 और 18 कैरेट के अनुमान देखें। गहने में पत्थर लगे हों तो उनका वजन हटाकर सोने का वजन लें।</p>`],
      ["net-weight", "What if the jewellery weighs 69 g with stones?", `
        <p>Suppose a necklace weighs 69 g on the scale and the evaluator identifies 3 g of stones and other non-gold parts. Use 66 g for the estimate. At the same rate, the difference from the 69 g figure is three times the per-gram rate. Ask for the measured weight of the excluded parts before accepting a quote.</p>`],
      ["mixed-purity", "How to value a mix of 22K and 18K pieces", `
        <p>For 40 g of eligible 22K jewellery and 29 g of eligible 18K jewellery, multiply each weight by its own rate and add the two amounts. Check the <a href="/gold-rate">latest gold rates</a> and use the <a href="/gold-rate-calculation">gold value calculator</a> for each group. Compare the final offer with the itemised estimate.</p>`],
    ],
  }),
  article({
    "id": 20301,
    "slug": "sell-gold-without-hallmark",
    "title": "Can You Sell Gold Without a Hallmark? A Valuation Checklist",
    "seoTitle": "Sell Gold Without a Hallmark: What Buyers Check",
    "category": "Selling gold",
    "description": "An unmarked gold ornament may still be assessed. Ask the branch whether it handles that type of item, what records to bring and how it will verify the metal and your ownership.",
    "excerpt": "An unmarked gold ornament may still be assessed. Ask the branch whether it handles that type of item, what records to bring and how it will verify the metal and your ownership.",
    "readMinutes": 3,
    "publishedAt": "2026-12-17",
    "image": "/gold-xrf-testing.webp",
    "imageAlt": "Gold jewellery purity testing",
    "keywords": [
      "sell gold without hallmark",
      "old gold jewellery without hallmark",
      "unhallmarked gold valuation"
    ],
    "sections": [
      [
        "bring-the-item",
        "Bring the piece and any records you have",
        "<p>An invoice, repair receipt or original box may help explain the piece, particularly if it has been repaired or inherited. Check the <a href=\"/documents\">branch document list</a> and call first if you have no purchase record. Tell the evaluator which pieces are yours to sell and which you only want valued.</p>"
      ],
      [
        "ask-where-it-was-tested",
        "Ask how the purity result was obtained",
        "<p>Check inside a ring and around a clasp for any mark you may have missed. If there is no readable mark, ask which areas will be tested and whether they include solder or replacement parts. A chain and its clasp can give different readings. Have the evaluator explain which result is used for each part before discussing price.</p>"
      ],
      [
        "review-the-offer",
        "Match the testing result with the written offer",
        "<p>Ask for the tested purity, eligible weight, buying rate and payable amount for the item. If you compare an unmarked piece with a hallmarked piece, use the tested grades and eligible weights for each piece. For a step-by-step comparison, read our <a href=\"/blogs/compare-old-gold-buyers-with-itemised-quotes\">itemised quote guide</a> or use the <a href=\"/branches#branch-map\">branch locator</a> to plan a visit.</p>"
      ]
    ]
  }),
  article({
    "id": 20302,
    "slug": "release-some-pledged-gold-after-part-payment",
    "title": "Can You Release Some Pledged Gold After Part Payment?",
    "seoTitle": "Gold Loan Part Payment: Can You Release Some Jewellery?",
    "category": "Gold loans",
    "description": "Ask the lender to confirm which item can be released and how much you would need to pay before sending a part payment. A payment against the loan and the release of an ornament are separate steps.",
    "excerpt": "Ask the lender to confirm which item can be released and how much you would need to pay before sending a part payment. A payment against the loan and the release of an ornament are separate steps.",
    "readMinutes": 3,
    "publishedAt": "2026-12-17",
    "image": "/service-pledged-gold.webp",
    "imageAlt": "Jewellery and loan paperwork",
    "keywords": [
      "gold loan partial release",
      "release some pledged gold",
      "gold loan part payment jewellery release"
    ],
    "sections": [
      [
        "choose-the-ornament",
        "Ask about the specific piece you need",
        "<p>Take your pledge receipt and identify the exact ornament, such as the chain or a specific pair of bangles. Ask the lender whether your product permits a partial release and whether the item is separately recorded. Agree on which pieces will remain pledged before arranging a payment or a collection appointment.</p>"
      ],
      [
        "request-two-calculations",
        "Get the payment and remaining balance in writing",
        "<p>Ask for the amount due for the requested release, the validity date, any processing charges, and what balance and collateral would remain. A lender may reassess the value of the jewellery it will keep. If you are comparing partial release with closing the account, ask for a full payoff figure as a separate option.</p>"
      ],
      [
        "check-the-new-inventory",
        "Keep an updated receipt after collection",
        "<p>When an item is handed over, compare its description with the pledge record. Ask for a receipt that shows what was returned and what the lender still holds. If you plan to sell a released item, book a valuation after it is back with you. For the full settlement process, see <a href=\"/blogs/pledged-gold-lender-closure-quote-checklist\">the lender closure quote checklist</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20303,
    "slug": "check-jewellery-when-collecting-after-gold-loan-closure",
    "title": "Collecting Jewellery After a Gold Loan Closes: What to Check",
    "seoTitle": "Collecting Gold After Loan Closure: Jewellery Checklist",
    "category": "Gold loans",
    "description": "Bring the pledge record and repayment proof to collection. Compare the returned items with the original list and record any discrepancy with the lender before leaving.",
    "excerpt": "Bring the pledge record and repayment proof to collection. Compare the returned items with the original list and record any discrepancy with the lender before leaving.",
    "readMinutes": 3,
    "publishedAt": "2026-12-17",
    "image": "/experience-documentation.webp",
    "imageAlt": "Valuation and transaction paperwork",
    "keywords": [
      "collect gold after loan closure",
      "gold loan jewellery return checklist",
      "gold loan settlement documents"
    ],
    "sections": [
      [
        "before-collection",
        "Confirm that the release is ready",
        "<p>Ask which branch will return the jewellery, whether an appointment is needed and who must attend. Take the identification and documents the lender requests, along with the original pledge inventory if available. Confirm the loan reference number and final payment receipt match the same account.</p>"
      ],
      [
        "compare-items",
        "Check the pieces against your pledge inventory",
        "<p>Review the item count, descriptions and any original photos with the lender’s representative. Look at details such as detachable pendants, earring backs and matching pairs. If you notice a difference or damage, ask the lender to record it and give you a reference for the follow-up before you leave.</p>"
      ],
      [
        "retain-records",
        "Keep the lender’s handover record",
        "<p>Ask for the payment acknowledgement, closure confirmation and collection record that the lender provides. If you later want to sell only part of the jewellery, keep the collection list and prepare a separate list of the pieces for sale. See <a href=\"/blogs/selling-part-of-a-gold-jewellery-set\">how to request an offer for selected pieces</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20304,
    "slug": "gold-loan-auction-notice-what-to-check",
    "title": "Received a Gold Loan Auction Notice? What to Check First",
    "seoTitle": "Gold Loan Auction Notice: Check Dues, Dates and Options",
    "category": "Gold loans",
    "description": "Contact the lender using official details and confirm the loan reference, amount due and action deadline in writing. Ask which options are still available for your account.",
    "excerpt": "Contact the lender using official details and confirm the loan reference, amount due and action deadline in writing. Ask which options are still available for your account.",
    "readMinutes": 3,
    "publishedAt": "2026-12-17",
    "image": "/valuation-offer.webp",
    "imageAlt": "Reviewing a written gold valuation",
    "keywords": [
      "gold loan auction notice",
      "pledged gold auction notice",
      "gold loan auction dues"
    ],
    "sections": [
      [
        "verify-notice",
        "Verify the notice before making a payment",
        "<p>Check that the account or pledge reference matches your receipt. Use the lender’s official website, branch number or paperwork you already have to confirm that the notice is genuine. Ask for the latest amount due, the last date for action and the payment channels the lender accepts.</p>"
      ],
      [
        "ask-what-options-remain",
        "Ask what action would change the auction status",
        "<p>Request a written answer on whether overdue dues, full settlement or another option is still available for your account. If the lender says a payment will pause an auction, ask when it must clear and how you will receive confirmation. A quotation from a gold buyer cannot change the lender’s deadline. <a href=\"https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13140\">Check RBI’s current lending directions</a> for the relevant lender category.</p>"
      ],
      [
        "keep-the-records",
        "Keep a record of every conversation and payment",
        "<p>Save the notice, receipts and messages under the same account number. If the lender has already auctioned the jewellery, ask for the sale statement and how it accounted for dues and any remaining amount. If you are still arranging release, use the <a href=\"/blogs/pledged-gold-lender-closure-quote-checklist\">closure quote checklist</a> when requesting the lender’s figures.</p>"
      ]
    ]
  }),
  article({
    "id": 20201,
    "slug": "gold-price-history",
    "seoTitle": "5-Year and 30-Year Gold Price Charts in India",
    "title": "Gold Price History: Read a 5-Year or 30-Year Chart",
    "category": "Gold rates",
    "description": "A five-year chart is useful for seeing recent market cycles. A 30-year chart requires a consistent series and a scale that keeps earlier moves visible.",
    "excerpt": "A five-year chart is useful for seeing recent market cycles. A 30-year chart requires a consistent series and a scale that keeps earlier moves visible.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-rate.webp",
    "imageAlt": "",
    "keywords": [
      "gold prices chart 30 years",
      "2014 gold rate",
      "gold rate 2014",
      "1980 gold rate in india"
    ],
    "sections": [
      [
        "first-check",
        "Compare periods on one price series",
        "<p>Download or open one INR series and set the period before choosing daily, monthly or annual observations. Take the last available reading in each month if you want a month-end chart. On a long chart, compare a percentage or indexed scale with a rupee scale so later price increases do not visually flatten the earlier moves.</p>"
      ],
      [
        "second-check",
        "Build a chart starting at 100",
        "<p>Divide each observation by the first reading and multiply by 100. If the series later reads 135 on that scale, the benchmark is 35% above the starting point. Make sure the source and timestamp convention stay the same. <a href=\"https://www.gold.org/goldhub/data/gold-prices\">Open the World Gold Council price series</a> or read our <a href=\"/blogs/gold-price-history-india\">India gold-price history guide</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20202,
    "slug": "gold-price-history-in-india",
    "seoTitle": "India Gold Rate History Chart: 1960, 1980 and 1994",
    "title": "Historical Gold Rates in India: How to Check 1960, 1980 or 1994",
    "category": "Gold rates",
    "description": "To check an older Indian gold price, first identify whether the source gives an annual average, a year-end reading or a quote from a specific date and city.",
    "excerpt": "To check an older Indian gold price, first identify whether the source gives an annual average, a year-end reading or a quote from a specific date and city.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-bars.webp",
    "imageAlt": "",
    "keywords": [
      "gold rate 1980 in india",
      "gold rate chart last 20 years",
      "1994 gold rate in india",
      "1960 gold rate in india"
    ],
    "sections": [
      [
        "first-check",
        "Look up the period the source actually covers",
        "<p>For a year such as 1960, 1980 or 1994, look for a source with a documented series for that period. Keep the publication date and the quoted unit. A historical rupee price per tola can be converted to a price per 10 g by multiplying it by 10 and dividing by 11.6638, if the source used the standard tola.</p>"
      ],
      [
        "second-check",
        "Label gaps instead of filling them with estimates",
        "<p>If one source starts after your target year, switch to a documented historical series and mark where the sources change. If a chart is nominal, its rupee values do not reflect inflation. Start with the <a href=\"https://www.gold.org/goldhub/data/gold-prices\">World Gold Council historical series</a> and see <a href=\"/blogs/gold-price-history-india\">how we compare Indian gold benchmarks</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20203,
    "slug": "gold-worth-more-than-10-years-ago",
    "seoTitle": "Gold Rate After 10 Years: Compare Past and Present Value",
    "title": "Is Your Gold Worth More Than It Was 10 Years Ago?",
    "category": "Gold rates",
    "description": "Compare a past reference with a current quote using the same weight and purity. A historical gain cannot establish what gold will be worth in five or ten years.",
    "excerpt": "Compare a past reference with a current quote using the same weight and purity. A historical gain cannot establish what gold will be worth in five or ten years.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/calculator-jewellery.webp",
    "imageAlt": "",
    "keywords": [
      "gold rate prediction for next 5 years",
      "gold rate after 10 years"
    ],
    "sections": [
      [
        "first-check",
        "Compare a bill with a resale quote",
        "<p>On the original invoice, separate metal value from taxes and making charges where the figures are available. On today’s quote, ask for eligible weight, tested purity and final payment. A jewellery bill and a metal-only resale quote answer different questions, so compare the metal figures first if you want to see the price move.</p>"
      ],
      [
        "second-check",
        "Use scenarios if the decision depends on a future price",
        "<p>Take the current offer as a baseline. Compare what would happen if the rate fell 10%, stayed flat or rose 10% with weight and purity fixed. These are planning scenarios, and all three can be applied to the same item without guessing a market price. Check <a href=\"/gold-rate\">Aryan’s published rates</a> before getting a fresh quote.</p>"
      ]
    ]
  }),
  article({
    "id": 20204,
    "slug": "bank-of-baroda-gold-loan-interest-rate",
    "seoTitle": "Bank of Baroda Gold Loan Interest Rate and Loan per Gram",
    "title": "Bank of Baroda Gold Loan: Interest and Loan Amount per Gram",
    "category": "Gold loans",
    "description": "Check Bank of Baroda’s quote for the specific product and branch. The interest rate tells you the cost of borrowing, while the amount per gram depends on assessed collateral and lending terms.",
    "excerpt": "Check Bank of Baroda’s quote for the specific product and branch. The interest rate tells you the cost of borrowing, while the amount per gram depends on assessed collateral and lending terms.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/service-pledged-gold.webp",
    "imageAlt": "",
    "keywords": [
      "bob gold loan per gram rate today",
      "bank of baroda gold loan 1 gram rate today",
      "gold loan bob interest rate",
      "bank of baroda gold loan per 10 gram"
    ],
    "sections": [
      [
        "first-check",
        "Ask how the per-gram amount is calculated",
        "<p>Bring the ornament details and ask the lender what purity and net weight it has accepted. If a written quote offers ₹50,000 against 10 eligible grams, its effective advance is ₹5,000 per gram. That is an illustrative calculation and cannot be used as a current Bank of Baroda quote. A per-10-gram figure needs to use the same grade and valuation basis.</p>"
      ],
      [
        "second-check",
        "Compare annual interest and what you would pay to close",
        "<p>Ask for the annual rate, fees, due dates, net disbursal and closure amount on a date you choose. Use <a href=\"https://bankofbaroda.bank.in/\">Bank of Baroda’s official site</a> to locate the relevant gold-loan product and confirm the current quote with the branch. Compare it using the <a href=\"/blogs/gold-loan-interest-rates\">gold loan comparison checklist</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20205,
    "slug": "huid-number-on-gold",
    "seoTitle": "HUID Number on Gold: How to Check It Online",
    "title": "HUID Number on Gold: What It Means and Where to Find It",
    "category": "Gold purity",
    "description": "HUID stands for Hallmark Unique Identification. In the current BIS system, the code is a six-character alphanumeric mark linked to the jewellery article.",
    "excerpt": "HUID stands for Hallmark Unique Identification. In the current BIS system, the code is a six-character alphanumeric mark linked to the jewellery article.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-xrf-testing.webp",
    "imageAlt": "",
    "keywords": [
      "gold hallmark check",
      "gold huid number check online",
      "huid number in gold",
      "huid full form in gold"
    ],
    "sections": [
      [
        "first-check",
        "Read the engraving without guessing",
        "<p>Check inner surfaces, clasps or flat areas and use a loupe or a well-lit photo if the stamp is small. Compare lookalike characters, such as a letter and a digit, before entering the code. If earrings or bangles were sold as a set, read each item’s mark rather than copying a code from one piece.</p>"
      ],
      [
        "second-check",
        "Check the record and what to do when it is unreadable",
        "<p>Use Verify HUID in BIS Care and compare the record with the piece. For older or worn items, keep the invoice and ask the jeweller or an assaying centre about the next step. See <a href=\"/blogs/gold-hallmark-verification-online\">how to check a hallmark in BIS Care</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20206,
    "slug": "gold-hallmark-types",
    "seoTitle": "Gold Hallmark Types: Older Stamps, HUID and KDM",
    "title": "Types of Gold Hallmarks: Older Stamps, Current HUID and KDM",
    "category": "Gold purity",
    "description": "A gold item may carry an older hallmark, a current BIS marking with HUID, or other stamps such as KDM. Read the full mark before drawing a conclusion about purity.",
    "excerpt": "A gold item may carry an older hallmark, a current BIS marking with HUID, or other stamps such as KDM. Read the full mark before drawing a conclusion about purity.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-purity.webp",
    "imageAlt": "",
    "keywords": [
      "gold kdm full form"
    ],
    "sections": [
      [
        "first-check",
        "Sort the marks by what they tell you",
        "<p>A fineness number gives a nominal grade. A BIS symbol identifies the marking system, and a current HUID can be checked in BIS Care. Older jewellery may use the previous format without HUID. Photograph all visible marks and keep the original paperwork if you have it.</p>"
      ],
      [
        "second-check",
        "Separate a workmanship stamp from purity evidence",
        "<p>A KDM stamp should not be treated as a BIS certificate. When you compare old and new pieces, ask the evaluator to show which part was tested and how the result is recorded. See the <a href=\"https://www.pib.gov.in/PressReleasePage.aspx?PRID=1904262&lang=2&reg=3\">official explanation of the BIS hallmark transition</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20207,
    "slug": "kdm-gold-vs-hallmark",
    "seoTitle": "KDM vs 22 Carat Gold: What Does the Hallmark Mean?",
    "title": "KDM vs 22 Carat Gold: What Does the Hallmark Mean?",
    "category": "Gold purity",
    "description": "KDM and 22K describe different things. KDM refers to a soldering method. 22 carat describes gold purity. A piece can be both, but a KDM stamp alone.",
    "excerpt": "KDM and 22K describe different things. KDM refers to a soldering method. 22 carat describes gold purity. A piece can be both, but a KDM stamp alone does not establish 22K purity.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-testing-omio-scene.webp",
    "imageAlt": "",
    "keywords": [
      "kdm full form in gold",
      "kdm gold full form",
      "kdm full form gold",
      "what is kdm in gold"
    ],
    "sections": [
      ["resale-answer", "Is KDM gold the same as 22K?", "<p>A 916 mark identifies the 22K grade. When comparing two chains, ask for a reading on the links as well as the soldered joint. If the main metal tests as 22K, use the 22K buying rate for the eligible weight. Check <a href=\"/gold-rate\">today\u2019s indicative rates</a>.</p>"],
      [
        "first-check",
        "Check the joint and the main part of the piece",
        "<p>A necklace assembled with solder can show different readings at a joint and on the main body. Tell the evaluator about any repair or replacement you know of. Ask whether the reading used for the quote represents the whole item or one spot.</p>"
      ],
      [
        "second-check",
        "Use the hallmark and test for the questions they answer",
        "<p>Read any grade, BIS symbol and HUID separately. If a piece only says KDM, ask for a physical purity assessment before using a 22K price. The <a href=\"/blogs/916-hallmark-gold\">916 fineness guide</a> explains how to read a confirmed purity.</p>"
      ]
    ]
  }),
  article({
    "id": 20208,
    "slug": "995-gold-meaning",
    "seoTitle": "995 vs 999 Gold: Purity and Price Difference per Gram",
    "title": "995 vs 999 Gold: Purity and Price Difference per Gram",
    "category": "Gold purity",
    "description": "995 gold is 99.5% pure and 999 is 99.9% pure. Compare the price difference per gram and per 10 grams using a dated IBJA example.",
    "excerpt": "995 gold means 99.5% purity. 999 gold means 99.9% purity. The difference is 0.4 percentage points, or 0.04 g of gold in a 10 g bar. To compare prices, subtract the 995 rate from the 999 rate for the same date, session and weight.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-jewellery.webp",
    "imageAlt": "",
    "keywords": [
      "995 vs 999 gold price today",
      "gold 999 means",
      "gold 995 means",
      "995 gold"
    ],
    "sections": [
      [
        "price-difference",
        "What is the price difference between 995 and 999 gold?",
        "<p>In one <a href='https://www.ibjarates.com/'>IBJA benchmark</a> for 24 December 2026, the difference was ₹503 per 10 g, or ₹50.30 per gram. This is a historical example. For a current comparison, use the latest matching 995 and 999 quotes.</p><table><caption>IBJA example for 24 December 2026</caption><thead><tr><th scope='col'>Grade</th><th scope='col'>Per 10 g</th><th scope='col'>Per gram</th></tr></thead><tbody><tr><th scope='row'>995</th><td>₹1,25,217</td><td>₹12,521.70</td></tr><tr><th scope='row'>999</th><td>₹1,25,720</td><td>₹12,572.00</td></tr><tr><th scope='row'>Difference</th><td>₹503</td><td>₹50.30</td></tr></tbody></table><p>For a 5 g bar, this example gives a difference of ₹251.50. A buyer may quote a different amount after checking the bar, its weight and purity. Compare the final amounts you would receive.</p>"
      ],
      [
        "24k-grades",
        "Is 995 gold 24K?",
        "<p>Both 995 and 999 are grades of 24K gold. The number tells you how many parts out of 1,000 are gold. A 99.50% purity label means 995 fineness. If you see only 24K, ask which grade the seller used before comparing prices.</p>"
      ],
      [
        "first-check",
        "Compare the same 10 g weight",
        "<p>Ten grams at 995 fineness contains 9.95 g nominal fine gold, while 10 g at 999 fineness contains 9.99 g. The difference is 0.04 g. If you compare sealed bars, also record the brand, condition and documents required by the buyer.</p>"
      ],
      [
        "second-check",
        "Use the grade printed next to the rate",
        "<p>The <a href=\"https://ibjarates.com/\">IBJA benchmark</a> publishes separate grade rows. Match the quote date, grade and unit before comparing. If you already have a buying rate for 995 gold, confirm how the buyer applied it before making another fineness adjustment. See the <a href=\"/blogs/sell-gold-bars-biscuits-valuation-checklist\">gold-bar resale checklist</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20209,
    "slug": "difference-between-22k-and-24k-gold",
    "seoTitle": "Difference Between 22K and 24K Gold for Resale",
    "title": "22K vs 24K Gold: What Changes When You Sell?",
    "category": "Gold purity",
    "description": "22K gold is nominally about 91.7% gold, while 24K refers to the highest karat grade and is commonly quoted using a precise fineness such as 999.",
    "excerpt": "22K gold is nominally about 91.7% gold, while 24K refers to the highest karat grade and is commonly quoted using a precise fineness such as 999.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-xrf-testing.webp",
    "imageAlt": "",
    "keywords": [
      "what is the difference between 22k and 24k gold",
      "what is difference between 22k and 24k gold",
      "difference between 24k and 22k gold",
      "difference between 24 karat and 22 karat gold"
    ],
    "sections": [
      [
        "first-check",
        "Compare 22K jewellery with a fine-gold coin",
        "<p>Use eligible grams, not the gross weight of an item with stones or fittings. A 10 g plain 22K item and a 10 g fine-gold coin can attract different prices because the tested fineness, product form and buyer’s terms differ.</p>"
      ],
      [
        "second-check",
        "Choose the correct rate before multiplying",
        "<p>Compare the 22K and fine-gold rows on the <a href=\"/gold-rate\">published rates page</a>. Ask whether the evaluator has already adjusted the rate for purity. See the <a href=\"/blogs/22k-gold-selling-price-vs-exchange-credit\">22K sale versus exchange guide</a> if you are choosing between a cash sale and a new purchase.</p>"
      ]
    ]
  }),
  article({
    "id": 20210,
    "slug": "14-karat-gold",
    "seoTitle": "14 Carat Gold Purity Percentage and the 585 Stamp",
    "title": "14 Karat Gold Purity: What 585 Means",
    "category": "Gold purity",
    "description": "14K is nominally 14 parts gold out of 24, or about 58.33%. A 585 fineness mark indicates 58.5% nominal gold content.",
    "excerpt": "14K is nominally 14 parts gold out of 24, or about 58.33%. A 585 fineness mark indicates 58.5% nominal gold content.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-purity.webp",
    "imageAlt": "",
    "keywords": [
      "purity of 14 carat gold",
      "14 carat gold purity percentage",
      "14 carat gold purity",
      "14 karat gold purity"
    ],
    "sections": [
      [
        "first-check",
        "Understand the grade rather than judging by colour",
        "<p>Gold alloys can look yellow, white or rose at similar grades. Find the stamp and ask the buyer to test the piece. A 585 stamp and a 14K marking are commonly encountered together, but read the fineness and test result as recorded.</p>"
      ],
      [
        "second-check",
        "Calculate fine-gold content from eligible weight",
        "<p>If the confirmed fineness is 585 and net eligible alloy is 8 g, nominal fine-gold content is 8 × 0.585 = 4.68 g. That is a metal-content calculation. For what a buyer may offer, see <a href=\"/blogs/14-karat-gold-rate-today\">the 14K selling-value guide</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20211,
    "slug": "20-carat-gold-purity-percentage",
    "seoTitle": "20 Carat Gold Purity: 83.33% or 833? | Aryan Gold Buyers",
    "title": "20 Carat Gold Purity Percentage: What Does 833 Mean?",
    "category": "Gold purity",
    "description": "20 carat gold is about 83.33% pure. The 833 mark means 83.3% gold. See how to convert 20K to a percentage and calculate gold content by weight.",
    "excerpt": "20 carat gold contains about 83.33% gold by weight. The 833 mark corresponds to 20 carat gold and means 833 parts of gold per 1,000, or 83.3%. The difference comes from expressing purity in karats versus whole parts per thousand.",
    "modifiedAt": "2026-12-28",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-testing-omio-scene.webp",
    "imageAlt": "",
    "keywords": [
      "20 carat gold hallmark number",
      "20 carat gold percentage",
      "20 carat gold hallmark"
    ],
    "sections": [
      [
        "purity-in-hindi",
        "20 कैरेट में कितने प्रतिशत सोना होता है?",
        "<p lang='hi'>20 कैरेट सोने में लगभग 83.33% सोना होता है। 20 को 24 से भाग देकर 100 से गुणा करें। 833 की मुहर का मतलब है कि 1,000 हिस्सों में 833 हिस्से सोने के हैं, यानी 83.3%।</p>"
      ],
      [
        "833-in-carat",
        "833 gold is how many carats?",
        "<p>833 gold corresponds to 20 carats. To convert fineness to karats, multiply 833 by 24 and divide by 1,000. The result is 19.992, which corresponds to the 20K grade. For 10 g of metal at 833 fineness, the gold content is 8.33 g. By comparison, 10 g at 916 fineness contains 9.16 g of gold.</p><p>For the full hallmark, see <a href='/blogs/what-is-20-carat-gold'>what the 20K833 mark means</a> and <a href='/blogs/huid-number-on-gold'>how to check the HUID</a>.</p>"
      ],
      [
        "first-check",
        "Convert the mark into a percentage",
        "<p>Divide karats by 24 and multiply by 100, or divide a fineness number by 10 to get a percentage. For example, 833 fineness is 83.3%. To identify a BIS hallmark, check the full set of markings and any HUID, not the number alone.</p>"
      ],
      [
        "second-check",
        "Apply the confirmed reading to the metal weight",
        "<p>With 12 g of eligible weight and a tested fineness of 833, the equivalent fine-gold weight is 12 × 0.833 = 9.996 g. Use the buyer’s documented figure for your item and check <a href=\"/blogs/what-is-20-carat-gold\">how to handle a 20K resale quote</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20212,
    "slug": "what-is-20-carat-gold",
    "seoTitle": "What Is 20 Carat Gold? 20K833 Hallmark and Purity Explained",
    "title": "What Is 20 Carat Gold? 20K833 Hallmark and Purity Explained",
    "category": "Gold purity",
    "description": "What does 20K833 mean on gold? Learn how 20 carat gold compares with 22K, how to check the BIS hallmark and how buyers calculate a resale offer.",
    "excerpt": "20 carat gold (20K) contains about 83.3% gold. A 20K833 stamp indicates 20 karats and 833 parts of gold per 1,000 parts of alloy. To check a modern BIS hallmark, look for the BIS mark and the six-character HUID alongside the purity grade.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-jewellery.webp",
    "imageAlt": "",
    "keywords": [
      "20 carat gold purity percentage",
      "20 carat gold purity"
    ],
    "sections": [
      [
        "20k833-hallmark",
        "What does the 20K833 hallmark mean?",
        "<p>20K means 20 parts gold out of 24. The number 833 expresses fineness in parts per thousand. A stamp reading 20K833 alone cannot confirm that the item has a genuine BIS hallmark. Look for the BIS symbol, the purity mark and the six-character Hallmark Unique Identification number. Use the <a href='/blogs/huid-number-on-gold'>HUID verification guide</a> to check the number in the BIS Care app.</p>"
      ],
      [
        "20k-vs-22k",
        "20 carat vs 22 carat gold by weight",
        "<p>For the same 10 g of gold alloy, the marked fineness gives these approximate fine-gold weights. Use the net metal weight after excluding stones and other non-gold parts.</p><table><caption>Gold content at the marked fineness</caption><thead><tr><th scope='col'>Mark</th><th scope='col'>Gold content</th><th scope='col'>Gold in 10 g</th></tr></thead><tbody><tr><th scope='row'>20K833</th><td>83.3%</td><td>8.33 g</td></tr><tr><th scope='row'>22K916</th><td>91.6%</td><td>9.16 g</td></tr></tbody></table><p>If a buyer quotes a rate per gram for 20K gold, multiply that rate by the eligible weight. The rate already reflects the purity, so applying 83.3% again would understate the estimate. Check <a href='/gold-rate'>published gold rates</a> and ask which rate applies to your piece.</p>"
      ],
      [
        "first-check",
        "Keep a 20K piece separate from 22K jewellery",
        "<p>A mixed tray may include pieces of more than one karat. Label the pieces by invoice or known stamp and ask the evaluator to test each group. If both go into one calculation, ask which purity the buyer applied to each item.</p>"
      ],
      [
        "second-check",
        "Confirm the basis for the offer",
        "<p>Ask whether the quoted rate is already adjusted to the 20K reading or derived from a fine-gold price. The final figure should explain the rate, eligible weight and any separate adjustments. Use the <a href=\"/blogs/20-carat-gold-purity-percentage\">20K purity and 833 conversion</a> to check the units.</p>"
      ]
    ]
  }),
  article({
    "id": 20213,
    "slug": "14-karat-gold-rate-today",
    "seoTitle": "What Is 14K Gold Worth Today? Selling Price Estimate",
    "title": "What Is 14K Gold Worth Today? Estimate a Selling Price",
    "category": "Gold rates",
    "description": "To estimate 14K gold value, use the buyer’s 14K rate per eligible gram. If you start with a fine-gold price, use the tested fineness to calculate a metal-value reference.",
    "excerpt": "To estimate 14K gold value, use the buyer’s 14K rate per eligible gram. If you start with a fine-gold price, use the tested fineness to calculate a metal-value reference.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-coins.webp",
    "imageAlt": "",
    "keywords": [
      "14k of gold worth",
      "14k gold worth"
    ],
    "sections": [
      [
        "first-check",
        "Test a worked example",
        "<p>At an illustrative fine-gold price of ₹8,000 per gram, 585 alloy represents ₹4,680 per gram of metal value. A piece with 5 eligible grams would represent ₹23,400 on that basis. This is an example using an assumed rate and excludes any offer adjustments.</p>"
      ],
      [
        "second-check",
        "Compare the figure to an actual quote",
        "<p>Check the latest available rate and ask for a quote in the same unit. When a buyer already quotes per gram for 14K, multiplying by eligible grams is sufficient before any disclosed adjustment. Read the <a href=\"/blogs/14-karat-gold\">14K purity guide</a> and check <a href=\"/gold-rate\">published gold rates</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20214,
    "slug": "types-of-gold-in-india",
    "seoTitle": "Types of Gold in India: Jewellery, Coins and Bars",
    "title": "Types of Gold in India: Solid, Plated, Coins and Bars",
    "category": "Gold purity",
    "description": "Jewellery can differ by alloy, colour, and construction. Coins and bars are often sold by stamped fineness, while plated jewellery needs a different assessment from solid gold.",
    "excerpt": "Jewellery can differ by alloy, colour, and construction. Coins and bars are often sold by stamped fineness, while plated jewellery needs a different assessment from solid gold.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-xrf-testing.webp",
    "imageAlt": "",
    "keywords": [
      "variety of gold"
    ],
    "sections": [
      [
        "first-check",
        "Identify how the item was made",
        "<p>A single description such as yellow gold or white gold describes appearance. Ask whether the piece is solid alloy, plated, or made with a different metal underneath. Find out how stones or detachable backs are included in the stated weight.</p>"
      ],
      [
        "second-check",
        "Use the right checklist for each form",
        "<p>For a coin or bar, keep the original packaging and invoice and ask whether the buyer handles that type. For solid jewellery, request a test and a breakdown by eligible weight. See the <a href=\"/blogs/gold-plated-jewellery-vs-gold-resale\">guide to plated and solid gold</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20215,
    "slug": "9k-gold-375-hallmark",
    "seoTitle": "Hallmark for 9 Carat Gold: What the 375 Stamp Means",
    "title": "9K Gold and the 375 Stamp: Purity and Valuation",
    "category": "Gold purity",
    "description": "A 375 stamp means 375 parts gold per thousand, equal to 37.5% nominal gold content. This matches the arithmetic for 9K gold.",
    "excerpt": "A 375 stamp means 375 parts gold per thousand, equal to 37.5% nominal gold content. This matches the arithmetic for 9K gold.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-purity.webp",
    "imageAlt": "",
    "keywords": [
      "hallmark for 9 carat gold"
    ],
    "sections": [
      [
        "first-check",
        "See how much gold the alloy represents",
        "<p>An item with 8 eligible grams at 375 fineness represents 8 × 0.375 = 3 g nominal fine gold. If the item has non-gold parts, the calculation should start with eligible alloy weight after assessment.</p>"
      ],
      [
        "second-check",
        "Check more than the stamp",
        "<p>Look for the complete marking on the item and confirm what standard applies to it. If a buyer accepts the item, ask for the tested reading and grade-specific rate. See <a href=\"/blogs/9-gram-gold-rate-today\">the worked guide to 9K and 9 g gold prices</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20216,
    "slug": "what-is-rose-gold",
    "seoTitle": "Rose Gold Resale Value in India: Does It Sell for Less?",
    "title": "Rose Gold Resale Value in India: Does It Sell for Less?",
    "category": "Gold purity",
    "description": "Rose gold has resale value. Its pink colour comes mainly from copper in the alloy. The selling price depends on the tested karat, eligible weight and.",
    "excerpt": "Rose gold has resale value. Its pink colour comes mainly from copper in the alloy. The selling price depends on the tested karat, eligible weight and buyer\u2019s rate.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-testing-omio-scene.webp",
    "imageAlt": "",
    "keywords": [
      "what is rose gold"
    ],
    "sections": [
      ["resale-answer", "How does rose gold exchange value compare with cash?", "<p>For a 6 g rose gold ring that tests as 18K, compare the cash offer with the exchange credit. If a shop offers \u20b940,000 credit on a \u20b965,000 replacement, you pay \u20b925,000. If you can sell for \u20b939,000 and buy the same replacement for \u20b962,000, your net cost is \u20b923,000. Check <a href=\"/gold-rate\">today\u2019s indicative rates</a>.</p>"],
      [
        "first-check",
        "Find the karat separately from the colour",
        "<p>Compare the fineness stamp and invoice rather than deciding by shade. For example, rose and yellow jewellery can both be 18K. If two pieces of the same colour come from different manufacturers, have them assessed separately.</p>"
      ],
      [
        "second-check",
        "Bring plated or stone-set pieces with supporting details",
        "<p>Tell the buyer if you know the item is plated or includes steel, stones or a detachable fitting. Ask what was tested before a rate is applied. Compare <a href=\"/blogs/gold-plated-jewellery-vs-gold-resale\">how plated jewellery differs from solid gold</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20217,
    "slug": "bhori-gold-price",
    "seoTitle": "1 Bhori Gold in Grams: Weight and Price Conversion",
    "title": "1 Bhori Gold in Grams: Convert Before Comparing Prices",
    "category": "Gold weights",
    "description": "Where the seller uses bhori to mean the standard tola, 1 bhori is about 11.6638 g. Confirm the gram value on the bill before estimating a price.",
    "excerpt": "Where the seller uses bhori to mean the standard tola, 1 bhori is about 11.6638 g. Confirm the gram value on the bill before estimating a price.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-weight.webp",
    "imageAlt": "",
    "keywords": [
      "1 bhori gold in gram",
      "bhori to gram",
      "1 bhori to gram",
      "1 bhori in gram"
    ],
    "sections": [
      [
        "first-check",
        "Check how the bill writes the unit",
        "<p>If the invoice gives 2 bhori and the issuer confirms the standard tola, multiply 2 by 11.6638 to get 23.3276 g. If it gives grams as well, use that stated gram figure and ask the issuer to clarify any mismatch.</p>"
      ],
      [
        "second-check",
        "Convert a price quote into a comparable unit",
        "<p>Divide a per-bhori quote by 11.6638 if the standard conversion applies, then compare it with a gram quote for the same grade. The <a href=\"/blogs/tola-to-gram-converter\">tola converter</a> and <a href=\"/blogs/gold-weight-units-india\">Indian gold units guide</a> can help.</p>"
      ]
    ]
  }),
  article({
    "id": 20218,
    "slug": "gold-rate-per-tola-today",
    "seoTitle": "Gold Rate per Tola Today: Convert a Per-Gram Price",
    "title": "Gold Rate per Tola Today: Convert a Per-Gram Quote",
    "category": "Gold rates",
    "description": "Multiply the current per-gram rate for the correct grade by 11.6638 to estimate the rate per standard tola.",
    "excerpt": "Multiply the current per-gram rate for the correct grade by 11.6638 to estimate the rate per standard tola.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-weight.webp",
    "imageAlt": "",
    "keywords": [
      "gold rate in tola"
    ],
    "sections": [
      [
        "first-check",
        "Use the declared grade and the same time",
        "<p>If a hypothetical rate is ₹8,000 per gram, one standard tola represents about ₹93,310.40. Divide a per-tola offer by 11.6638 to compare it with a per-gram offer, and make sure both quotes use the same purity.</p>"
      ],
      [
        "second-check",
        "Verify the eligible weight of a real piece",
        "<p>A one-tola invoice may show the total weight of the ornament. Ask how stones or fittings were accounted for before treating the whole weight as eligible. See <a href=\"/gold-rate\">today’s published rates</a> and the <a href=\"/blogs/tola-to-gram-converter\">gold weight converter</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20219,
    "slug": "gold-valuation-certificate",
    "seoTitle": "Gold Valuation Certificate: What to Request and Keep",
    "title": "Gold Valuation Certificate: What to Request and Keep",
    "category": "Selling gold",
    "description": "Ask whoever requested the certificate what type of report they accept. A resale quote, hallmark report and formal valuation may serve different purposes.",
    "excerpt": "Ask whoever requested the certificate what type of report they accept. A resale quote, hallmark report and formal valuation may serve different purposes.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/old-gold-assessment.webp",
    "imageAlt": "",
    "keywords": [
      "gold valuation certificate"
    ],
    "sections": [
      [
        "first-check",
        "Agree on the recipient’s requirements",
        "<p>Find out whether the report needs an approved issuer, a date, photographs, signature, testing method or a stated valuation basis. If the document is for insurance or another formal purpose, confirm those requirements with the recipient first.</p>"
      ],
      [
        "second-check",
        "Check the item list and the figures",
        "<p>Review the description, gross and eligible weights, purity reading, reference rate and valuation date. Keep the invoice where available and compare the report to the item in your custody. See the <a href=\"/blogs/how-to-read-xrf-gold-testing-report\">guide to reading an XRF result</a> for the testing terms.</p>"
      ]
    ]
  }),
  article({
    "id": 20220,
    "slug": "platinum-vs-gold-price",
    "seoTitle": "Cost of Gold vs Platinum: Compare Price per Gram",
    "title": "Cost of Gold vs Platinum: Compare the Same Weight and Date",
    "category": "Gold rates",
    "description": "Compare the same mass unit, currency, observation date and grade. Retail jewellery prices also reflect the actual piece weight and charges.",
    "excerpt": "Compare the same mass unit, currency, observation date and grade. Retail jewellery prices also reflect the actual piece weight and charges.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-purchase-detail.webp",
    "imageAlt": "",
    "keywords": [
      "cost of gold vs platinum"
    ],
    "sections": [
      [
        "first-check",
        "Compare the reference prices per gram",
        "<p>Check the published grade and unit for each metal before converting. If one record is per 10 g and another per gram, divide the 10 g figure by 10. Then compare observations from the same date and note whether the records are wholesale benchmarks or shop quotes.</p>"
      ],
      [
        "second-check",
        "Compare finished rings separately",
        "<p>Two rings of the same width can weigh different amounts depending on material and design. Ask for a full invoice quote for each piece. If your actual question is what you will receive for an existing piece, read the <a href=\"/blogs/gold-vs-platinum-selling\">platinum and gold resale comparison</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20221,
    "slug": "best-month-to-buy-gold-in-india",
    "seoTitle": "Best Time to Buy Gold in India: Compare Seasonal Quotes",
    "title": "Best Month or Day to Buy Gold in India: A Practical Checklist",
    "category": "Gold rates",
    "description": "There is no reliably cheapest calendar month. Choose a buying window that fits your occasion, and compare the full bill for the same weight, purity and design.",
    "excerpt": "There is no reliably cheapest calendar month. Choose a buying window that fits your occasion, and compare the full bill for the same weight, purity and design.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-rate.webp",
    "imageAlt": "",
    "keywords": [
      "best time to buy gold in india",
      "best day to buy gold",
      "good day to buy gold",
      "auspicious days to buy gold"
    ],
    "sections": [
      [
        "first-check",
        "Compare festival offers on the total invoice",
        "<p>If one store discounts making charges, ask for its gold rate, eligible weight, making charges and the total after all charges. A promotion can be attractive even when a quoted metal rate is higher, depending on the final bill. Keep written quotes from the same day.</p>"
      ],
      [
        "second-check",
        "Separate your preferred day from your price decision",
        "<p>If you prefer an auspicious day, collect sample quotes beforehand and set a budget on the final price. Check what may change if a booking deposit holds only the design and not the rate. For a historical reference, see the <a href=\"/blogs/gold-price-history-india\">India gold price chart guide</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20222,
    "slug": "where-can-i-sell-gold",
    "seoTitle": "Best Place to Sell Gold Near Me: Compare Local Quotes",
    "title": "Where Can I Sell Gold Near Me? Choose a Buyer and Compare Quotes",
    "category": "Selling gold",
    "description": "Start with a buyer that assesses your item type, can show how it tested the gold and explains the amount payable before you decide.",
    "excerpt": "Start with a buyer that assesses your item type, can show how it tested the gold and explains the amount payable before you decide.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-offer.webp",
    "imageAlt": "",
    "keywords": [
      "best place to sell gold"
    ],
    "sections": [
      [
        "first-check",
        "Call before bringing jewellery, coins or bars",
        "<p>Ask what items the shop handles, whether you need an appointment, and what to bring if an invoice is missing. Use the <a href=\"/branches#branch-map\">Aryan branch locator</a> to compare directions and opening hours in Bengaluru, Chennai or Hosur.</p>"
      ],
      [
        "second-check",
        "Ask how the offer and payment work",
        "<p>Request a quote with the eligible weight, purity and rate shown separately. Ask when and how payment would be made if you accept. If your gold is with a lender, open the <a href=\"/services/release-pledged-gold\">pledged-gold assistance page</a> before booking a normal valuation.</p>"
      ]
    ]
  }),
  article({
    "id": 20223,
    "slug": "mens-gold-ring-resale-value",
    "seoTitle": "Men’s Gold Ring Resale Value: Weight, Purity and Stones",
    "title": "Men’s Gold Ring Resale Value: Weight, Purity and Stones",
    "category": "Selling gold",
    "description": "A ring’s resale estimate uses its tested purity and eligible metal weight. Band size, design and stones can affect the scale weight and what the buyer will use.",
    "excerpt": "A ring’s resale estimate uses its tested purity and eligible metal weight. Band size, design and stones can affect the scale weight and what the buyer will use.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/old-gold-assessment.webp",
    "imageAlt": "",
    "keywords": [
      "gold rings weight"
    ],
    "sections": [
      [
        "first-check",
        "Write down gross and eligible weight",
        "<p>Imagine a ring weighs 9 g with a stone and the evaluator confirms 7.5 g eligible metal. Calculate the metal estimate from 7.5 g and the matching rate. Ask whether an insert, engraving repair or replaced section affected the reading.</p>"
      ],
      [
        "second-check",
        "Compare two quotes for the same band",
        "<p>Note whether each buyer used the same eligible weight and the same grade. If one quote includes a separate figure for a stone, compare that component separately. See the <a href=\"/blogs/sell-gold-ring-resale-value\">ring selling checklist</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20224,
    "slug": "18-karat-gold",
    "seoTitle": "18 Carat Gold Purity Percentage and 750 Fineness",
    "title": "18 Karat Gold Purity: Why 18K Equals 750 Fineness",
    "category": "Gold purity",
    "description": "18 karat gold is 75% nominal gold. The equivalent fineness is 750 parts per thousand, while 833 is approximately 20K.",
    "excerpt": "18 karat gold is 75% nominal gold. The equivalent fineness is 750 parts per thousand, while 833 is approximately 20K.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-jewellery.webp",
    "imageAlt": "",
    "keywords": [
      "percentage of gold in 18 carat",
      "what's 18 karat gold",
      "purity of 18 karat gold",
      "833 gold means"
    ],
    "sections": [
      [
        "first-check",
        "Do the fraction for the karat you see",
        "<p>Divide the karat by 24 to get the nominal fraction. If 16 g of eligible metal is tested at 750, it represents 12 g fine gold. If a reading says 833 instead, use it as printed and ask why it differs from the expected 18K grade.</p>"
      ],
      [
        "second-check",
        "Apply purity only once in the quote",
        "<p>An 18K rate is already specific to that grade. If the offer is quoted at a per-gram 18K rate, multiply it by eligible grams and check the final adjustment if any. See the <a href=\"/blogs/difference-between-18k-and-22k-gold\">18K versus 22K comparison</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20225,
    "slug": "difference-between-18k-and-22k-gold",
    "seoTitle": "Difference Between 18K and 22K Gold Selling Quotes",
    "title": "18K vs 22K Gold: Compare Two Jewellery Quotes",
    "category": "Gold purity",
    "description": "18K is nominally 75% gold and 22K is about 91.7%. Ask which grade was used for each piece if you are selling both together.",
    "excerpt": "18K is nominally 75% gold and 22K is about 91.7%. Ask which grade was used for each piece if you are selling both together.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-xrf-testing.webp",
    "imageAlt": "",
    "keywords": [
      "difference between 18k and 22k gold"
    ],
    "sections": [
      [
        "first-check",
        "Use two rows when the grades differ",
        "<p>A tested 10 g 18K piece contains 7.5 g nominal fine gold. A 10 g piece at 916 fineness contains 9.16 g. That comparison holds for the same eligible metal weight, not two pieces with different stone or fitting weights.</p>"
      ],
      [
        "second-check",
        "Check the buyer’s quote for each grade",
        "<p>Ask for the 18K and 22K rates shown next to each group. Calculate the eligible weight for each separately and compare their subtotal with the total amount payable. See <a href=\"/gold-rate\">published gold rates</a> and the <a href=\"/blogs/916-hallmark-gold\">916 gold guide</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20226,
    "slug": "what-is-18-karat-gold",
    "seoTitle": "18 Carat Gold Hallmark: Check the 750 Stamp and HUID",
    "title": "How to Recognise an 18 Carat Gold Hallmark",
    "category": "Gold purity",
    "description": "Many 18K pieces carry a 750 fineness mark. For a current Indian BIS hallmark, read that grade together with the BIS symbol and HUID where present.",
    "excerpt": "Many 18K pieces carry a 750 fineness mark. For a current Indian BIS hallmark, read that grade together with the BIS symbol and HUID where present.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-purity.webp",
    "imageAlt": "",
    "keywords": [
      "hallmark 18 carat gold"
    ],
    "sections": [
      [
        "first-check",
        "Check the stamp where it is easiest to read",
        "<p>Use good light inside a ring or near a clasp. Read all parts of the mark and compare them with the bill. If the item is old or the engraving is incomplete, avoid filling in missing characters and ask the seller or a recognised assaying centre for help.</p>"
      ],
      [
        "second-check",
        "Use verification and valuation for separate steps",
        "<p>An available HUID can be looked up in BIS Care. For a sale, ask how the buying branch measured the item and what eligible weight it used. See <a href=\"/blogs/gold-hallmark-verification-online\">the BIS Care verification steps</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20227,
    "slug": "what-is-24-karat-gold",
    "seoTitle": "What 24 Carat Gold Means: Check 995 and 999 Fineness",
    "title": "What Does 24 Carat Gold Mean? Check 999 and 995 Marks",
    "category": "Gold purity",
    "description": "24 carat describes the highest karat class. For a specific bar or coin, use the actual fineness on the item or certificate, such as 999 or 995.",
    "excerpt": "24 carat describes the highest karat class. For a specific bar or coin, use the actual fineness on the item or certificate, such as 999 or 995.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-testing-omio-scene.webp",
    "imageAlt": "",
    "keywords": [
      "24 carat means"
    ],
    "sections": [
      [
        "first-check",
        "Read the finer detail on the bar or coin",
        "<p>The karat description alone does not tell you whether a bar is stamped 995 or 999. Check the engraving, invoice and sealed packaging if available. If the piece is jewellery, ask which purity was measured rather than assuming a coin or bar grade.</p>"
      ],
      [
        "second-check",
        "Match the exact grade when looking up a price",
        "<p>Use the row in the benchmark or written purchase quote for the actual fineness. For a closer comparison of high-purity grades, see <a href=\"/blogs/995-gold-meaning\">995 versus 999 gold</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20228,
    "slug": "gold-rate-today-india",
    "seoTitle": "IBJA Gold Rate Chart Today: Read 999 and 916 Prices",
    "title": "IBJA Gold Rate Chart Today: Read 999, 916 and AM/PM Prices",
    "category": "Gold rates",
    "description": "The IBJA chart lists benchmark rates by grade and publication session. Use the date, fineness and quoted weight unit on the chart before converting a price.",
    "excerpt": "The IBJA chart lists benchmark rates by grade and publication session. Use the date, fineness and quoted weight unit on the chart before converting a price.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-bars.webp",
    "imageAlt": "",
    "keywords": [
      "ibja gold rate chart"
    ],
    "sections": [
      [
        "first-check",
        "Find the right row and session",
        "<p>Open the <a href=\"https://ibjarates.com/\">IBJA rate chart</a>. Pick the grade, such as 999 or 916, and check whether the row shows an opening or closing rate. If the gold quote is per 10 grams, divide by 10 to get the corresponding per-gram reference. Compare like sessions and units when checking prices from two dates.</p>"
      ],
      [
        "second-check",
        "Use a benchmark to prepare, then request a quote",
        "<p>Check when the latest rate was published if you are looking on a weekend or holiday. A current Aryan jewellery offer depends on the rate it uses after inspecting eligible weight and purity. Compare <a href=\"/gold-rate\">Aryan’s published rates</a> and <a href=\"/blogs/gold-rate-weekends-bank-holidays\">the weekend benchmark guide</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20229,
    "slug": "9-gram-gold-rate-today",
    "seoTitle": "9 Grams vs 9 Carat Gold: Value per Gram Explained",
    "title": "9 Grams of Gold vs 9 Carat Gold: Price and Purity",
    "category": "Gold rates",
    "description": "Nine grams is a weight. Nine carat is a purity grade of 37.5%. Confirm both values before estimating what you might receive.",
    "excerpt": "Nine grams is a weight. Nine carat is a purity grade of 37.5%. Confirm both values before estimating what you might receive.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/calculator-jewellery.webp",
    "imageAlt": "",
    "keywords": [
      "9 carat gold 10 gram price in india",
      "9ct gold value per gram",
      "9ct gold worth per gram",
      "value 9ct gold per gram"
    ],
    "sections": [
      [
        "first-check",
        "Compare two different measurements",
        "<p>A 9 g item can be 18K or 22K. A 9K item can weigh 9 g, 10 g or any other weight. At 375 fineness, a 10 g item contains 3.75 g nominal fine gold and a 9 g item contains 3.375 g.</p>"
      ],
      [
        "second-check",
        "Check the quoted basis",
        "<p>Ask the buyer for a rate for the tested grade and multiply it by the eligible grams. If you are comparing a fine-gold reference instead, use the fine-gold equivalent, and read the <a href=\"/blogs/9k-gold-375-hallmark\">375 hallmark guide</a>.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20230,
    "slug": "250-gram-gold-price-today",
    "title": "250 Gram Gold Price in India: Compare 250 g and 250 mg",
    "category": "Gold rates",
    "description": "250 grams is one quarter of a kilogram. It is 1,000 times heavier than 250 milligrams.",
    "excerpt": "250 grams is one quarter of a kilogram. It is 1,000 times heavier than 250 milligrams.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-coins.webp",
    "imageAlt": "",
    "keywords": [
      "250 milligrams gold price",
      "250gm gold price in india",
      "250g gold price in india",
      "250g gold price"
    ],
    "sections": [
      [
        "first-check",
        "Confirm the unit before calculating",
        "<p>250 mg equals 0.25 g, so the two estimates use either 250 or 0.25 as the multiplier. At an illustrative grade-specific rate of ₹8,000 per gram, the two metal references are ₹20,00,000 and ₹2,000 respectively.</p>"
      ],
      [
        "second-check",
        "Ask for the right form and grade",
        "<p>A fine-gold bar, several coins and jewellery of mixed purities can all add to 250 g. Check whether the buyer handles the form you have and what purity is used for the quote.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20231,
    "slug": "100-gram-gold-price-today",
    "seoTitle": "100 Gram Gold Price in India: Bar vs Jewellery",
    "title": "100 Gram Gold Price in India: Bar and Jewellery Examples",
    "category": "Gold rates",
    "description": "100 grams equals ten units of 10 grams. Multiply the correct per-10 g rate by ten for a uniform lot.",
    "excerpt": "100 grams equals ten units of 10 grams. Multiply the correct per-10 g rate by ten for a uniform lot.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-weight.webp",
    "imageAlt": "",
    "keywords": [
      "price of 100 gram gold in india",
      "100 gram gold price in india",
      "100 gm gold price india"
    ],
    "sections": [
      [
        "first-check",
        "Use the right benchmark unit",
        "<p>When an official or retail rate is already per kilogram, use one tenth of that amount for 100 g at the same grade. When the rate is quoted per 10 g, multiply by ten. Check the date and purity beside the source price.</p>"
      ],
      [
        "second-check",
        "Separate a 100 g bar from 100 g of jewellery",
        "<p>Keep a bar’s packaging, stamp and invoice available. For jewellery, list stone-set and plain pieces separately and ask which eligible weight and purity the quote uses.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20232,
    "slug": "60-gram-gold-price-today",
    "title": "60 Gram Gold Price: Grams, Kilograms and a Resale Estimate",
    "category": "Gold rates",
    "description": "60 g is 0.06 kg. If a quote uses kg, convert it before multiplying by the rate.",
    "excerpt": "60 g is 0.06 kg. If a quote uses kg, convert it before multiplying by the rate.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-purchase-detail.webp",
    "imageAlt": "",
    "keywords": [
      "60 kg gold price in india",
      "60 gram gold price",
      "60 gram gold price in india"
    ],
    "sections": [
      [
        "first-check",
        "Check the scale of the quote",
        "<p>A 60 kg entry equals 60,000 g. It is a thousand times heavier than 60 g. Before relying on a calculator result, confirm the invoice units and whether the displayed rate is for a gram, 10 g or a kilogram.</p>"
      ],
      [
        "second-check",
        "Make a branch-ready list",
        "<p>For a 60 g family lot, write one line per piece and separate pieces you plan to keep. If the buyer finds several grades, calculate the weight for each grade separately.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20233,
    "slug": "250-gram-gold-price-today-guide-238",
    "title": "How to Value a 250 g Mixed Jewellery Lot",
    "category": "Gold rates",
    "description": "A 250 g total does not tell you how much will be eligible for one rate. Use an inventory and ask for itemised offers by tested purity.",
    "excerpt": "A 250 g total does not tell you how much will be eligible for one rate. Use an inventory and ask for itemised offers by tested purity.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-rate.webp",
    "imageAlt": "",
    "keywords": [
      "250 gram gold price today",
      "250 gram gold price"
    ],
    "sections": [
      [
        "first-check",
        "Split the lot before applying a rate",
        "<p>Suppose your inventory contains three groups of 100 g, 90 g and 60 g gross. The last group might include stones or fittings. Add the eligible weights after the inspection, then multiply each group by the rate for its own tested purity.</p>"
      ],
      [
        "second-check",
        "Record offers if you may sell only part",
        "<p>Ask for separate line totals so you can remove a piece without restarting the estimate. Use the <a href=\"/blogs/250-gram-gold-price-today\">250 g weight and price reference</a> only if you need to convert the total into another unit.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20234,
    "slug": "8-gram-gold-price-today",
    "seoTitle": "8 Grams of Gold Value: One Pavan Selling Estimate",
    "title": "8 Grams of Gold Value: One Pavan Selling Estimate",
    "category": "Gold rates",
    "description": "Eight grams equals one pavan or savaran under the 8 g convention used by our calculator. Check which grade the ornament was tested at.",
    "excerpt": "Eight grams equals one pavan or savaran under the 8 g convention used by our calculator. Check which grade the ornament was tested at.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-bars.webp",
    "imageAlt": "",
    "keywords": [
      "8 g of gold",
      "8 grams of gold value"
    ],
    "sections": [
      [
        "first-check",
        "Set the calculator unit once",
        "<p>Enter 1 in pavan mode or 8 in grams mode. Entering 8 in pavan mode would estimate 64 g. If you are reading a Tamil invoice, confirm the unit beside the number before choosing the setting.</p>"
      ],
      [
        "second-check",
        "Check whether both parts are included",
        "<p>For a pendant on a chain billed together at 8 g, ask whether the weight and grade can be recorded separately if you might keep the pendant. Apply each grade’s rate to its eligible weight.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20235,
    "slug": "150-gram-gold-price-today",
    "title": "150 Gram Gold Price Today in India: 24K, 22K and 18K",
    "category": "Gold rates",
    "description": "Check the 150 gm gold price in India using Aryan’s latest 24K, 22K and 18K rates. Compare the value of 150 grams by purity and net weight.",
    "excerpt": "To estimate the price of 150 grams of gold in India, multiply the rate per gram for your purity by 150. If the rate is quoted per 10 grams, multiply by 15. The table below uses Aryan Gold Buyers’ latest published rates for 24K, 22K and 18K.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/calculator-jewellery.webp",
    "imageAlt": "",
    "keywords": [
      "150 gram gold price in india",
      "150 grams gold price"
    ],
    "sections": [
      [
        "150-gram-price-bengali",
        "১৫০ গ্রাম সোনার দাম কত?",
        "<p lang='bn'>১৫০ গ্রাম সোনার আনুমানিক দাম জানতে আপনার সোনার ক্যারেট অনুযায়ী প্রতি গ্রামের দামকে ১৫০ দিয়ে গুণ করুন। প্রতি ১০ গ্রামের দাম দেওয়া থাকলে সেটিকে ১৫ দিয়ে গুণ করুন। উপরের ছকে ২৪, ২২ ও ১৮ ক্যারেটের হিসাব দেখুন। গয়নায় পাথর থাকলে শুধু সোনার ওজন ধরে হিসাব করুন।</p>"
      ],
      [
        "net-weight-150",
        "What if the jewellery weighs 150 g including stones?",
        "<p>If a piece weighs 150 g and the evaluator measures 6 g of stones and other non-gold parts, use 144 g for the estimate. At the same purity, the difference is six times the per-gram rate. Ask for the measured weight and the final offer before deciding whether to sell.</p>"
      ],
      [
        "first-check",
        "Do one line per purity group",
        "<p>For an example, if 100 eligible grams are tested at 22K and 50 eligible grams at 18K, multiply the matching 22K rate by 100 and the 18K rate by 50. Add the results to compare the full lot.</p>"
      ],
      [
        "second-check",
        "Check what the buyer weighed",
        "<p>If the gross bill total is 150 g but the tested eligible weights add to less, compare quotes at the eligible amount. Ask whether the invoice total includes stones, clasps or items that were not offered for sale.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20236,
    "slug": "44-gram-gold-price-today",
    "seoTitle": "44 Gram Gold Price: Chain and Pendant Valuation",
    "title": "44 Gram Gold Price: Weigh a Chain and Pendant Separately",
    "category": "Gold rates",
    "description": "A chain and pendant can add up to 44 g while having different fineness or eligible weights. Ask for two line items before comparing offers.",
    "excerpt": "A chain and pendant can add up to 44 g while having different fineness or eligible weights. Ask for two line items before comparing offers.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-coins.webp",
    "imageAlt": "",
    "keywords": [
      "44 gram gold price"
    ],
    "sections": [
      [
        "first-check",
        "Record what you want assessed",
        "<p>A chain of 35 g and a pendant of 9 g make 44 g in total. If the pendant has a stone or is tested as a different grade, use separate weight and rate lines instead of applying the chain’s price to the entire 44 g.</p>"
      ],
      [
        "second-check",
        "Use the result to compare a partial sale",
        "<p>Ask whether the offer for the chain is valid by itself. Record the rate and eligible chain weight for that quote, then keep the pendant figure separate.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20237,
    "slug": "50-gram-gold-price-today",
    "seoTitle": "50 Gram Gold Price in India: Bar and Jewellery Quotes",
    "title": "50 Gram Gold Price in India: Compare a Bar and Jewellery",
    "category": "Gold rates",
    "description": "50 g equals five blocks of 10 g. The correct rate depends on the grade, form and eligible weight.",
    "excerpt": "50 g equals five blocks of 10 g. The correct rate depends on the grade, form and eligible weight.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-weight.webp",
    "imageAlt": "",
    "keywords": [
      "50 gram gold price in india"
    ],
    "sections": [
      [
        "first-check",
        "Price a 50 g bar using its stamped fine grade",
        "<p>Find whether the bar is labelled 995 or 999 and compare the benchmark for that grade. Ask whether packaging or a receipt affects the buyer’s assessment. Do not assume the price for a gold bar applies to jewellery of the same gross weight.</p>"
      ],
      [
        "second-check",
        "Use a separate figure for jewellery fittings",
        "<p>If the item weighs 50 g but includes a fitting or stone, ask what eligible amount the buyer uses. Multiply that weight by the tested-grade quote and compare the result in the same unit.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20238,
    "slug": "140-gram-gold-price-today",
    "seoTitle": "140 Gram Gold Price: Valuing Part of a Jewellery Set",
    "title": "140 Gram Gold Price: Compare the Pieces in a Set",
    "category": "Gold rates",
    "description": "A 140 g set can include items you want to keep. Get a full inventory weight and a quote for the sale subset.",
    "excerpt": "A 140 g set can include items you want to keep. Get a full inventory weight and a quote for the sale subset.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-purchase-detail.webp",
    "imageAlt": "",
    "keywords": [
      "140 gram gold price"
    ],
    "sections": [
      [
        "first-check",
        "Identify the two groups",
        "<p>For a 140 g set with 30 g of pieces you plan to keep, start your sale inventory with the remaining 110 g gross. The buying estimate still needs eligible weight and the measured purity of each piece in that smaller group.</p>"
      ],
      [
        "second-check",
        "Ask how the offer changes if a piece stays out",
        "<p>Request the amount payable for each item or batch so you can change your selection. Keep the weigh-in record for all pieces, and compare only the sale subset when talking with another buyer.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20239,
    "slug": "400-gram-gold-price-today",
    "seoTitle": "400 Gram Gold Price in India: Larger Lot Valuation",
    "title": "400 Gram Gold Price in India: Weigh and Quote Larger Lots",
    "category": "Gold rates",
    "description": "400 grams is 0.4 kg. For a larger lot, prepare a written list of pieces or sealed products before comparing quotes.",
    "excerpt": "400 grams is 0.4 kg. For a larger lot, prepare a written list of pieces or sealed products before comparing quotes.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-rate.webp",
    "imageAlt": "",
    "keywords": [
      "400 gram gold price in india"
    ],
    "sections": [
      [
        "first-check",
        "Reconcile the weights against your inventory",
        "<p>One 100 g group and two 150 g groups add to 400 g gross. Label their grade and form separately and keep a line for anything that is not available for inspection. Ask the buyer to confirm the eligible weight of each group.</p>"
      ],
      [
        "second-check",
        "Confirm the figures before giving instructions",
        "<p>Compare dated written quotes using the same scope and purity. Confirm the branch can assess the type of gold you have, and ask how inspection and payment would be arranged before travelling.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20240,
    "slug": "65-gram-gold-price-today",
    "seoTitle": "65 Gram Gold Price: Pavan to Grams and Selling Value",
    "title": "65 Gram Gold Price: Convert Pavan and Grams Correctly",
    "category": "Gold rates",
    "description": "65 g equals 8.125 pavan using the 8 g convention. Use the unit printed on the bill when estimating a selling price.",
    "excerpt": "65 g equals 8.125 pavan using the 8 g convention. Use the unit printed on the bill when estimating a selling price.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-bars.webp",
    "imageAlt": "",
    "keywords": [
      "65 gram gold price"
    ],
    "sections": [
      [
        "first-check",
        "Add converted weights only after using the same unit",
        "<p>For example, 8 pavan is 64 g, so adding a 1 g item gives a 65 g total. This is the total inventory weight. Record separate rates if the pieces have different tested purities.</p>"
      ],
      [
        "second-check",
        "Check purchase weight against eligible sale weight",
        "<p>If the original bill shows a design with stones, ask whether the bill figure is gross or metal-only. Use the weight recorded in the valuation and confirm the buyer’s rate date before comparing offers.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20241,
    "slug": "180-gram-gold-price-today",
    "seoTitle": "180 Grams Gold Price: Invoice vs Eligible Weight",
    "title": "180 Grams Gold Price: Check Invoice Weight Against the Offer",
    "category": "Gold rates",
    "description": "For a 180 g inventory, check which invoices include stones and compare the written total with measured eligible weight.",
    "excerpt": "For a 180 g inventory, check which invoices include stones and compare the written total with measured eligible weight.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/calculator-jewellery.webp",
    "imageAlt": "",
    "keywords": [
      "180 grams gold price"
    ],
    "sections": [
      [
        "first-check",
        "Tie every item to a record",
        "<p>If invoices total 180 g but the buyer records 168 eligible grams, ask for a list of which pieces account for the difference. Keep comparison quotes together so both shops assess the same set.</p>"
      ],
      [
        "second-check",
        "Compare the sum of line values",
        "<p>Check the stated grade, eligible weight and rate for every group. Compare the final payable value separately from the price-per-gram figure so adjustments remain visible.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20242,
    "slug": "110-gram-gold-price-today",
    "title": "110 Gram Gold Price: Compare Two Written Offers",
    "category": "Gold rates",
    "description": "For a 110 g lot, compare the final payable amount after checking that both quotes use the same items and grade.",
    "excerpt": "For a 110 g lot, compare the final payable amount after checking that both quotes use the same items and grade.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-coins.webp",
    "imageAlt": "",
    "keywords": [
      "110 gram gold price"
    ],
    "sections": [
      [
        "first-check",
        "Put both offers in per-gram terms",
        "<p>Convert a per-10 g price by dividing by ten. If one evaluator uses 110 eligible grams and another uses fewer, ask what was excluded before deciding which quote is better. Record the timestamp so you can identify a rate change.</p>"
      ],
      [
        "second-check",
        "Keep the decision tied to the same pieces",
        "<p>Ask whether the offer remains valid if you return later or decide to keep one item. Keep a breakdown of each piece and compare the two offers item by item.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20243,
    "slug": "350-gram-gold-price",
    "seoTitle": "350 Gram Gold Price: Separate Bars and Jewellery",
    "title": "350 Gram Gold Price: Estimate Separate Bars and Jewellery",
    "category": "Gold rates",
    "description": "350 g can be 0.35 kg, but a mixed inventory should be valued in separate groups based on grade and form.",
    "excerpt": "350 g can be 0.35 kg, but a mixed inventory should be valued in separate groups based on grade and form.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-weight.webp",
    "imageAlt": "",
    "keywords": [
      "350 gram gold price"
    ],
    "sections": [
      [
        "first-check",
        "Avoid applying a bullion price to a mixed lot",
        "<p>For example, a 250 g sealed bar and 100 g gross jewellery add to 350 g. Keep the bar in its own line and check its stamped grade. For the jewellery, request the tested purity and eligible gold weight after assessment.</p>"
      ],
      [
        "second-check",
        "Check whether quotes are combined",
        "<p>If a buyer gives one total, ask for a separate value for each group to see how the offer was built. Confirm what happens if you decide to sell only the bar or only the jewellery.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20244,
    "slug": "26-gram-gold-price-today",
    "seoTitle": "26 Gram Gold Price: Weight, Karat and Selling Value",
    "title": "26 Gram Gold Price: Why Grams and Karats Are Different",
    "category": "Gold rates",
    "description": "26 g is mass. The karat scale goes up to 24, so a search for 26 carat may be treating the weight as a purity.",
    "excerpt": "26 g is mass. The karat scale goes up to 24, so a search for 26 carat may be treating the weight as a purity.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-purchase-detail.webp",
    "imageAlt": "",
    "keywords": [
      "26 gram gold price today"
    ],
    "sections": [
      [
        "first-check",
        "Write both inputs before checking the price",
        "<p>For a 26 g chain, record the tested grade separately, for example 22K. Multiply the 22K rate by the eligible weight if that is the grade the evaluator confirms. A gross 26 g weight may need adjustment for non-gold pieces.</p>"
      ],
      [
        "second-check",
        "Confirm the unit on the quote",
        "<p>Ask whether the quoted number is per gram or per 10 g. If the item is 26 eligible grams and the rate is per 10 g, the multiplier on that quoted rate is 2.6.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20245,
    "slug": "15-gram-gold-rate-today",
    "seoTitle": "15 Gram Gold Price vs 15 Carat Gold Value",
    "title": "15 Gram Gold Price: Separate Weight From 15 Carat Purity",
    "category": "Gold rates",
    "description": "15 grams is a weight. 15 carat is nominally 62.5% gold. They can occur together, but each is a separate input.",
    "excerpt": "15 grams is a weight. 15 carat is nominally 62.5% gold. They can occur together, but each is a separate input.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-rate.webp",
    "imageAlt": "",
    "keywords": [
      "15 gram gold rate today"
    ],
    "sections": [
      [
        "first-check",
        "Check older jewellery markings",
        "<p>On an inherited or imported item, photograph the stamp and ask the evaluator to identify the alloy. An item at 625 fineness with 15 eligible grams has 9.375 g nominal fine gold. If it is actually another purity, use that tested figure.</p>"
      ],
      [
        "second-check",
        "Use either a grade-specific quote or a fine-gold reference",
        "<p>Multiply the matching rate by the eligible grams if it is already a grade-specific quote. If starting from a fine-gold rate, ask how the buyer applied the purity factor before comparing offers.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20246,
    "slug": "31-gram-gold-price-today",
    "seoTitle": "31 Gram Gold Price: Check 31 g vs 310 g",
    "title": "31 Gram Gold Price: Tell 31 g and 310 g Apart",
    "category": "Gold rates",
    "description": "31 g and 310 g differ by a factor of ten. Check the invoice decimal and unit before entering the weight.",
    "excerpt": "31 g and 310 g differ by a factor of ten. Check the invoice decimal and unit before entering the weight.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-bars.webp",
    "imageAlt": "",
    "keywords": [
      "31 gram gold price today"
    ],
    "sections": [
      [
        "first-check",
        "Match the inventory to the number",
        "<p>A pair of bangles weighing 16 g and 15 g totals 31 g. If the invoice or a typed message appears to say 310 g, verify the figures on the original record or the scale. Use a separate line for each item.</p>"
      ],
      [
        "second-check",
        "Make the price unit explicit",
        "<p>At a per-10-gram quote, 31 eligible grams uses a multiplier of 3.1. For 310 eligible grams the multiplier is 31. These shortcuts only work when the grade is uniform and the eligible weight is correct.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20247,
    "slug": "118-gram-gold-price-today",
    "seoTitle": "118 Gram Gold Price: What if 116 Grams Are Eligible?",
    "title": "118 Gram Gold Price: What Changes if 116 g Is Eligible?",
    "category": "Gold rates",
    "description": "If a lot weighs 118 g and the evaluator records 116 eligible grams, the price comparison should use 116 g at the stated grade.",
    "excerpt": "If a lot weighs 118 g and the evaluator records 116 eligible grams, the price comparison should use 116 g at the stated grade.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/calculator-jewellery.webp",
    "imageAlt": "",
    "keywords": [
      "118 gram gold price today"
    ],
    "sections": [
      [
        "first-check",
        "Check the two-gram difference",
        "<p>Ask whether the difference is a non-gold fitting, stone weight, or a difference in which items the buyer assessed. At the same quoted rate, a 2 g reduction changes the estimate by two times that per-gram rate.</p>"
      ],
      [
        "second-check",
        "Keep a copy of the item-wise breakdown",
        "<p>Confirm which pieces and weights are included in the final offer before deciding. If another buyer uses 118 eligible grams, ask each evaluator to explain the basis before comparing the total.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20248,
    "slug": "6-gram-gold-rate-today",
    "seoTitle": "6 Grams of Gold: Estimate a Small Ornament’s Value",
    "title": "6 Gram Gold Price: Estimate the Value of a Small Piece",
    "category": "Gold rates",
    "description": "For a 6 g ornament, use the assessed eligible weight and tested purity. The gross reading can include a small stone or detachable piece.",
    "excerpt": "For a 6 g ornament, use the assessed eligible weight and tested purity. The gross reading can include a small stone or detachable piece.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-coins.webp",
    "imageAlt": "",
    "keywords": [
      "6 gram gold"
    ],
    "sections": [
      [
        "first-check",
        "Use a scale with a suitable resolution",
        "<p>For an earring or pendant, record whether a back or chain was on the scale. On a light item, even a difference of a few tenths of a gram can change the quote. Ask which components the buyer weighed.</p>"
      ],
      [
        "second-check",
        "Compare per-gram quotes in the same grade",
        "<p>If the buyer says 5.8 g is eligible, multiply the matching rate by 5.8. Compare written quotations built on the same figures, and keep any separate offer for a detachable part.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20249,
    "slug": "80-gram-gold-price-today",
    "title": "80 Grams Gold Price: Ten Pavan and the Resale Estimate",
    "category": "Gold rates",
    "description": "80 g equals 10 pavan in the 8 g convention. Confirm that the quoted weight is net eligible gold before using a rate.",
    "excerpt": "80 g equals 10 pavan in the 8 g convention. Confirm that the quoted weight is net eligible gold before using a rate.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-weight.webp",
    "imageAlt": "",
    "keywords": [
      "80 g of gold price"
    ],
    "sections": [
      [
        "first-check",
        "Avoid multiplying by ten twice",
        "<p>A 10 pavan figure can be entered as 10 in pavan mode or 80 in grams mode. If the price is per 10 g rather than per gram, an 80 g uniform-grade lot uses eight times that quote.</p>"
      ],
      [
        "second-check",
        "Check the grade across the set",
        "<p>If some pieces are 18K and others 22K, calculate the groups separately. Ask for separate weight and rate rows if the bill lists only one combined weight.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20250,
    "slug": "32-gram-gold-price-today",
    "seoTitle": "32 Gram Gold Price: Four Pavan and the Gram Rate",
    "title": "32 Gram Gold Price: Four Pavan or a Gram-Based Quote",
    "category": "Gold rates",
    "description": "32 g equals four pavan if each pavan represents 8 g. If a search or invoice uses a different local weight term, confirm its meaning before converting.",
    "excerpt": "32 g equals four pavan if each pavan represents 8 g. If a search or invoice uses a different local weight term, confirm its meaning before converting.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-purchase-detail.webp",
    "imageAlt": "",
    "keywords": [
      "32 gram gold price today"
    ],
    "sections": [
      [
        "first-check",
        "Check which weight unit the seller used",
        "<p>Read the bill for grams, pavan, savaran or another unit. Don’t assume an unfamiliar abbreviation refers to kilograms or is interchangeable with pavan. Ask the seller to write down the gram equivalent.</p>"
      ],
      [
        "second-check",
        "Estimate by the quantity on the scale",
        "<p>For an example, four eligible pavan converts to 32 eligible grams. Multiply 32 by the matching per-gram rate. Adjust the input if the evaluator records a lower eligible amount or different grades.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20251,
    "slug": "42-gram-gold-price-today",
    "seoTitle": "42 Gram Gold Price: Calculate by Tested Purity",
    "title": "42 Gram Gold Price: Compare a Purity-Adjusted Offer",
    "category": "Gold rates",
    "description": "At a uniform tested grade, multiply eligible grams by the buyer’s rate for that grade. A 42 g mix can require more than one rate.",
    "excerpt": "At a uniform tested grade, multiply eligible grams by the buyer’s rate for that grade. A 42 g mix can require more than one rate.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-rate.webp",
    "imageAlt": "",
    "keywords": [
      "42 gram gold price"
    ],
    "sections": [
      [
        "first-check",
        "Make a two-line estimate",
        "<p>Suppose the eligible weight is 30 g at 22K and 12 g at 18K. The estimate is 30 times the quoted 22K rate plus 12 times the quoted 18K rate. A single 22K rate on all 42 g would overstate this example.</p>"
      ],
      [
        "second-check",
        "Use the breakdown to check the quote",
        "<p>Ask to see which items were grouped under each grade before you compare buyers. Keep the timestamp and final amount payable alongside the two line items.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20252,
    "slug": "28-gram-gold-price-today",
    "seoTitle": "28 Gram Gold Price: Convert a Troy Ounce Quote",
    "title": "28 Gram Gold Price: Why an Ounce Quote Uses a Different Weight",
    "category": "Gold rates",
    "description": "28 g is not a troy ounce. A troy ounce is about 31.1035 g. Convert any ounce-based benchmark before comparing with a 28 g invoice.",
    "excerpt": "28 g is not a troy ounce. A troy ounce is about 31.1035 g. Convert any ounce-based benchmark before comparing with a 28 g invoice.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-bars.webp",
    "imageAlt": "",
    "keywords": [
      "28 gram gold price"
    ],
    "sections": [
      [
        "first-check",
        "Convert an ounce quote into a gram quote",
        "<p>Divide the troy-ounce quote by 31.1035 to get the approximate rate per gram in the same currency and grade. Multiply that result by 28 only if all 28 grams qualify at the matching grade.</p>"
      ],
      [
        "second-check",
        "Compare the local buying offer",
        "<p>An international ounce quote is a benchmark. Ask the branch which rupee buying rate it uses, and check whether its eligible weight is the same as the original 28 g gross figure.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20253,
    "slug": "37-gram-gold-price-today",
    "seoTitle": "37 g Gold Price: Eligible Weight and Selling Quote",
    "title": "37 Gram Gold Price: Work From the Weight Used in the Quote",
    "category": "Gold rates",
    "description": "A 37 g purchase invoice is a starting point. For a sale, use the buyer’s recorded eligible weight and tested grade.",
    "excerpt": "A 37 g purchase invoice is a starting point. For a sale, use the buyer’s recorded eligible weight and tested grade.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/calculator-jewellery.webp",
    "imageAlt": "",
    "keywords": [
      "37 g gold price"
    ],
    "sections": [
      [
        "first-check",
        "Compare the invoice and the scale",
        "<p>For example, a repair or a replacement clasp can affect weight or purity. Bring the invoice and explain any repair history you know. Ask the evaluator to record each part separately if the readings differ.</p>"
      ],
      [
        "second-check",
        "Check the rate and the final figure",
        "<p>For 37 eligible grams at the same grade, a rate per 10 g is multiplied by 3.7. If the quote uses a different eligible weight, update the multiplier and ask what accounts for the difference.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20254,
    "slug": "1-gram-gold-rate-today",
    "seoTitle": "1 Gram Gold Rate Today: Coin Price and Resale Value",
    "title": "1 Gram Gold Rate Today: Coin Price, Benchmark and Resale",
    "category": "Gold rates",
    "description": "The price of one gram depends on the purity and whether you are looking at a benchmark, a retail coin or a buyer’s offered rate.",
    "excerpt": "The price of one gram depends on the purity and whether you are looking at a benchmark, a retail coin or a buyer’s offered rate.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-coins.webp",
    "imageAlt": "",
    "keywords": [
      "gram value"
    ],
    "sections": [
      [
        "first-check",
        "Convert the benchmark into a gram value",
        "<p>If a published row is per 10 g, divide the matching grade’s quote by ten. For a retail coin, ask what charges or premium are added to the reference before you compare two sellers.</p>"
      ],
      [
        "second-check",
        "Ask how the buyer assesses a small coin",
        "<p>Retain the bill and packaging, and check whether the buyer accepts that coin. If you are valuing a gram of jewellery instead, check eligible weight and purity after inspection.</p><p>Check the <a href=\"/gold-rate\">published rate and timestamp</a> before using the <a href=\"/gold-rate-calculation\">gold calculator</a> to compare your estimate with an offer.</p>"
      ]
    ]
  }),
  article({
    "id": 20101,
    "slug": "gold-price-history-india",
    "title": "Gold Price History in India: How to Read a 1-Year or 10-Year Chart",
    "category": "Gold rates",
    "description": "Use the same currency, purity, weight unit and observation date when comparing Indian gold prices.",
    "excerpt": "Use the same currency, purity, weight unit and observation date when comparing Indian gold prices. A benchmark chart tracks a market reference. A resale offer also depends on the jewellery’s tested purity and eligible gold weight.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-rate.webp",
    "imageAlt": "Gold valuation rate illustration",
    "keywords": [
      "gold price chart last 1 year india",
      "gold prices last 10 years",
      "gold rate historical chart"
    ],
    "sections": [
      [
        "chart",
        "Find a historical gold price series in rupees",
        "<p>Use the <a href=\"https://www.gold.org/goldhub/data/gold-prices\">World Gold Council gold price series</a> for historical comparisons. Select INR and a one-year, five-year or ten-year window if available. For recent Indian physical market readings, use <a href=\"https://ibjarates.com/\">IBJA’s published opening and closing benchmarks</a>. Record the source, date, currency, purity and unit before using a figure.</p>"
      ],
      [
        "compare",
        "Compare the same points in the series",
        "<p>For a one-year comparison, use the same basis for the start and end, such as the last available closing reading in each period. Calculate percentage change as (ending rate − starting rate) ÷ starting rate × 100. In a hypothetical move from ₹6,000 to ₹6,600 per gram, the increase is 10%. Monthly averages and year-end values answer different questions, so label the method if you make a chart.</p>"
      ],
      [
        "old-quotes",
        "Check what an older price actually represents",
        "<p>Historical quotes can refer to different grades, cities and units. A date alone cannot establish that an old newspaper price matches a present-day retail or resale series. For a sale estimate, switch to <a href=\"/gold-rate\">Aryan’s published rates</a> and the <a href=\"/gold-rate-calculation\">gold calculator</a>, using the purity and eligible weight of your item.</p>"
      ]
    ]
  }),
  article({
    "id": 20102,
    "slug": "gold-loan-interest-rates",
    "title": "Gold Loan Interest Rates in India: Compare Fees and Tenure",
    "category": "Gold loans",
    "description": "Compare current gold loan interest rates, fees and tenure. See how a lower annual rate can cost more and calculate the amount due at closure.",
    "excerpt": "To find a low-interest gold loan, compare written quotes for the same amount and repayment date. Ask for the annual rate, all fees and the total due. A lender’s advertised minimum rate may apply only to certain amounts or repayment plans.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/service-pledged-gold.webp",
    "imageAlt": "Gold jewellery beside loan paperwork",
    "keywords": [
      "gold loan interest rates",
      "gold loan per gram rate",
      "gold loan overdraft"
    ],
    "sections": [
      [
        "compare-rates",
        "How to compare the lowest gold loan interest rates",
        "<p>Check the lender’s current rate for your loan amount and repayment plan. Ask whether the rate can change and whether you qualify for the advertised minimum. Compare the cash you receive after deductions with the total you will repay, including any fees paid separately.</p><p>For example, suppose you borrow ₹1,00,000 for six months and repay the principal at the end. These illustrative quotes assume simple interest, no other charges and fees paid upfront.</p><table><caption>Six-month cost on ₹1,00,000</caption><thead><tr><th scope='col'>Annual rate</th><th scope='col'>Interest</th><th scope='col'>Fees</th><th scope='col'>Total cost</th></tr></thead><tbody><tr><td>9%</td><td>₹4,500</td><td>₹1,000</td><td>₹5,500</td></tr><tr><td>10%</td><td>₹5,000</td><td>₹200</td><td>₹5,200</td></tr></tbody></table><p>The 10% quote costs ₹300 less because the lower fees outweigh the extra interest. Ask for the lender’s repayment schedule before comparing an EMI loan with this example.</p>"
      ],
      [
        "loan-tenure",
        "How gold loan tenure affects interest",
        "<p>Tenure is the time you have to repay the loan. With simple interest on an unchanged ₹1,00,000 balance at 10% a year, three months cost ₹2,500 in interest and six months cost ₹5,000. With monthly instalments, the outstanding balance can fall as you repay principal. Ask when interest is due, whether you can close early and what you owe on your intended repayment date.</p>"
      ],
      [
        "amount",
        "Separate interest from the amount lent per gram",
        "<p>A lender first assesses eligible weight and purity and then applies the rules for its product. Ask for the proposed principal and divide it by the eligible grams to see the loan amount per gram. For example, an illustrative ₹60,000 offer against 12 eligible grams works out to ₹5,000 per gram. That figure says how much is being advanced. Read the annual interest rate separately.</p>"
      ],
      [
        "terms",
        "Compare written offers on the same repayment schedule",
        "<p>Ask for the annual rate, net amount disbursed, processing and valuation charges, instalment schedule, and amount due on a planned closure date. When comparing an overdraft with a lump-sum loan, ask exactly when interest starts and how it is calculated on the drawn balance. Check the lender’s own current offer, such as the <a href=\"https://bankofbaroda.bank.in/loans/lending-against-collaterals/lending-against-gold-collateral/consumption-purposes\">Bank of Baroda product page</a>, and confirm the terms in writing before relying on an advertised figure.</p>"
      ],
      [
        "closure",
        "Check how the jewellery is released",
        "<p>Ask when the branch can release the items after payment, what proof you need and how your final dues are confirmed. See the <a href=\"/blogs/pledged-gold-lender-closure-quote-checklist\">lender closure quote checklist</a> if your gold is already pledged, or <a href=\"/blogs/gold-loan-vs-selling-old-gold\">compare borrowing and selling</a> if you still hold the jewellery.</p>"
      ]
    ]
  }),
  article({
    "id": 20103,
    "slug": "gold-hallmark-verification-online",
    "title": "How to Verify a Gold Hallmark and HUID Using BIS Care",
    "category": "Gold purity",
    "description": "Open the official BIS Care app and use Verify HUID to look up the six-character code stamped on the item.",
    "excerpt": "Open the official BIS Care app and use Verify HUID to look up the six-character code stamped on the item. Compare the displayed details with the jewellery and invoice.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-purity.webp",
    "imageAlt": "Gold purity valuation illustration",
    "keywords": [
      "BIS hallmark check online",
      "HUID number on gold",
      "gold checking app"
    ],
    "sections": [
      ["related-question", "How do you verify a BIS hallmark and HUID?", "<p>Use Verify HUID in the BIS Care app. Compare the result with the jewellery and invoice. A photo of a certificate alone cannot establish that the item carries the same mark.</p>"],
      [
        "find-code",
        "Locate the marks before opening the app",
        "<p>Look on the clasp, inner band or other stamped area and use better lighting if needed. BIS explains that the current format includes the BIS mark, the karat or fineness mark and a six-character alphanumeric HUID. Photograph the stamp for your own reference so you can check lookalike characters without guessing. <a href=\"https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/hallmarking-faq/?lang=en\">Read the official BIS hallmarking FAQ</a>.</p>"
      ],
      [
        "check-app",
        "Compare the app result with your item",
        "<p>Open Verify HUID in BIS Care, enter each character and check the result for the piece you are holding. If the code fails, recheck the stamp and contact the seller or a BIS-recognised assaying centre. Older jewellery may use a previous marking format, so keep the invoice and ask how it can be verified.</p>"
      ],
      [
        "valuation",
        "Ask what will be tested for a sale",
        "<p>A hallmark lookup helps identify a recorded article. At valuation, ask which part the buyer tested and whether the listed weight includes stones or non-gold fittings. Keep the purity reading and eligible weight with the offer. See <a href=\"/blogs/how-to-check-a-gold-purity-test-before-selling\">what to ask during a gold purity test</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20104,
    "slug": "916-hallmark-gold",
    "title": "What Does 916 Gold Mean? Fineness and Resale Value",
    "category": "Gold purity",
    "description": "A 916 stamp denotes nominal fineness of 916 parts per thousand, commonly paired with 22K gold.",
    "excerpt": "A 916 stamp denotes nominal fineness of 916 parts per thousand, commonly paired with 22K gold. Check the complete hallmark and confirm the tested purity and eligible weight before estimating a resale offer.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-jewellery.webp",
    "imageAlt": "Gold jewellery on emerald velvet",
    "keywords": [
      "916 gold means",
      "24k vs 22k",
      "KDM gold vs hallmark",
      "995 vs 999"
    ],
    "sections": [
      [
        "fineness",
        "Read the grade on the piece",
        "<p>A fineness number is expressed per thousand. For example, 750 indicates 75% nominal gold content and 916 indicates 91.6%. Marks such as 995 and 999 indicate different fine-gold grades. KDM is an older term associated with soldering and does not identify a BIS grade. Use the <a href=\"https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/hallmarking-faq/?lang=en\">BIS hallmarking FAQ</a> to check the current markings, and look up a HUID where present.</p>"
      ],
      [
        "karats",
        "Compare nominal karat proportions",
        "<p>The nominal karat fraction is karat ÷ 24. As arithmetic examples, 18K is 75%, 20K is about 83.33%, 14K is about 58.33%, and 9K is 37.5%. A stamped fineness and a physical test should be read as shown rather than rounded to fit a table. Colour also depends on the added metals, so rose or white gold can be sold in different karats.</p>"
      ],
      [
        "estimate",
        "Use the rate for the matching purity",
        "<p>If the buyer quotes a rate already stated per gram for 22K gold, multiply by eligible grams. Applying the purity adjustment again would double-count it. If the only rate available is a fine-gold reference, ask how the buyer converts it to the tested grade. Compare the <a href=\"/gold-rate\">published gold rates</a> and <a href=\"/blogs/18k-vs-24k-gold-selling-rate\">the 18K and 24K selling-rate guide</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20105,
    "slug": "10-gram-gold-rate-today",
    "title": "10 Grams of Gold Price Today: Estimate by Weight and Purity",
    "category": "Gold rates",
    "description": "Multiply the eligible gold weight by the current per-gram rate for the matching purity.",
    "excerpt": "Multiply the eligible gold weight by the current per-gram rate for the matching purity. For a 10 g estimate, multiply that rate by 10 and check the publication timestamp.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/calculator-jewellery.webp",
    "imageAlt": "Jewellery and valuation calculator",
    "keywords": [
      "10 grams of gold price",
      "1 gram gold price",
      "250 gram gold price today"
    ],
    "sections": [
      [
        "formula",
        "Convert a quote to the same weight unit",
        "<p>If a rate is quoted per 10 g, divide by 10 to get a per-gram figure for that purity. At an illustrative ₹8,000 per gram, 1 g is ₹8,000, 8 g is ₹64,000, 10 g is ₹80,000 and 15 g is ₹1,20,000. For 150 g or 250 g, use the same formula and check that all the eligible metal is of the same tested purity before multiplying.</p>"
      ],
      [
        "check",
        "Check the weight on the invoice or scale",
        "<p>Confirm whether the weight includes gemstones, clasps or other materials. A 10 g item with 8 g of eligible 22K gold uses 8 g and the 22K rate. When a batch includes multiple grades, calculate each group separately and add the results. A search that gives a weight in milligrams or kilograms should be converted to grams before entering it.</p>"
      ],
      [
        "today",
        "Find the current rate before comparing offers",
        "<p>Open <a href=\"/gold-rate\">Aryan’s published rates</a>, check the rate status and enter the eligible weight in the <a href=\"/gold-rate-calculation\">calculator</a>. Use the output as a metal estimate for comparing quotes. Ask the branch to explain the rate, weight and payable amount after testing.</p>"
      ]
    ]
  }),
  article({
    "id": 20106,
    "slug": "gold-weight-units-india",
    "title": "Kasulu Gold in Grams: How to Calculate the Weight",
    "category": "Gold weights",
    "description": "How much do 100 kasulu weigh? Use the grams per kasu on your bill to calculate the total. Compare examples for 1, 2, 4, 8, 10, 13 and 100 kasulu.",
    "excerpt": "100 kasulu weigh 50 grams if each kasu weighs 0.5 g, or 100 grams if each weighs 1 g. There is no fixed weight for a kasu. Multiply the number of pieces by the weight per piece on your bill.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-weight.webp",
    "imageAlt": "Gold jewellery on a scale",
    "keywords": [
      "1 kasu how many grams",
      "bhori to gram",
      "gold rate in tola"
    ],
    "sections": [
      ["kasulu-in-grams", "How many grams are in 1 to 100 kasulu?", "<p>How many grams is 1 kasu? Check the weight stamped on the piece or listed on the bill. The two columns below are examples for equal-weight pieces. If the pieces differ, add their individual weights.</p><table><caption>Example weights for kasulu in grams</caption><thead><tr><th scope=\"col\">Count</th><th scope=\"col\">0.5 g each</th><th scope=\"col\">1 g each</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>0.5 g</td><td>1 g</td></tr><tr><th scope=\"row\">2</th><td>1 g</td><td>2 g</td></tr><tr><th scope=\"row\">4</th><td>2 g</td><td>4 g</td></tr><tr><th scope=\"row\">8</th><td>4 g</td><td>8 g</td></tr><tr><th scope=\"row\">10</th><td>5 g</td><td>10 g</td></tr><tr><th scope=\"row\">13</th><td>6.5 g</td><td>13 g</td></tr><tr><th scope=\"row\">100</th><td>50 g</td><td>100 g</td></tr></tbody></table><p>For 13 kasulu weighing 0.5 g each, multiply 13 × 0.5 to get 6.5 g. If your bill already lists the weight of the entire necklace, use that total. Ask the evaluator to separate stones and other non-gold parts before estimating the gold value.</p>"],
      [
        "common",
        "Use a confirmed unit from the receipt",
        "<p>A pavan or savaran entry of 2.5 converts to 20 g using the 8 g convention. Two standard tola convert to about 23.3276 g. If your jeweller uses bhari or bhori to mean one standard tola, 1 bhari weighs about 11.6638 g. Ask for the gram equivalent in writing where the word is unfamiliar or the invoice uses a local convention.</p>"
      ],
      [
        "kasu",
        "Check whether kasu describes a coin or a unit",
        "<p>A description such as kasu necklace can refer to coin-shaped pieces in the design. The weight of the necklace or of each fitted piece needs measurement. Start with the gram figure shown on the bill, and point out beads or fittings that may affect the eligible gold weight.</p>"
      ],
      [
        "estimate",
        "Convert the weight before applying a rate",
        "<p>Use the <a href=\"/blogs/gold-weight-conversion-chart\">gold weight chart</a> or <a href=\"/blogs/tola-to-gram-converter\">tola converter</a>. For a per-tola price, divide by 11.6638 before comparing with a per-gram rate at the same purity. Then estimate using the grade and net weight the evaluator used.</p>"
      ]
    ]
  }),
  article({
    "id": 20107,
    "slug": "how-to-read-xrf-gold-testing-report",
    "title": "How to Read an XRF Gold Testing Report Before Selling",
    "category": "Gold purity",
    "description": "Read the measured gold percentage, test location and eligible weight together.",
    "excerpt": "Read the measured gold percentage, test location and eligible weight together. Ask which reading applies to each piece in the quote.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-xrf-testing.webp",
    "imageAlt": "Gold purity testing equipment",
    "keywords": [
      "XRF gold testing report",
      "gold valuation certificate"
    ],
    "sections": [
      [
        "read",
        "Read the gold figure and the test location",
        "<p>Look for Au, the chemical symbol for gold. Check whether the report shows a percentage or fineness and note where the reading was taken. A reading of 75.0% gold corresponds to 750 parts per thousand on the same percentage basis. If a clasp, joint or pendant differs from the rest, ask for readings that show which parts the evaluator assessed.</p>"
      ],
      [
        "quote",
        "Match the readings to the offer",
        "<p>Write down gross weight, eligible weight, tested purity, rate and final offer by item. An assessment sheet can document what was measured. If someone requests a valuation certificate, ask which issuer and format they accept before assuming the quote sheet meets that purpose. Read <a href=\"/blogs/how-to-check-a-gold-purity-test-before-selling\">what to ask the evaluator</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20108,
    "slug": "gold-vs-platinum-selling",
    "title": "Gold vs Platinum Resale Value: How to Compare Offers",
    "category": "Selling gold",
    "description": "Compare the amount payable for each piece after testing, using separate metal prices and each item’s eligible weight.",
    "excerpt": "Compare the amount payable for each piece after testing, using separate metal prices and each item’s eligible weight.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/valuation-overview.webp",
    "imageAlt": "Jewellery valuation illustration",
    "keywords": [
      "gold vs platinum resale value",
      "platinum vs gold price"
    ],
    "sections": [
      [
        "metal",
        "Confirm the metal before comparing rates",
        "<p>A white finish can appear on different metals. Give the buyer the stamp and any invoice, and ask them to identify the metal and purity. Use a gold quote only for gold and ask whether the buyer handles platinum before making the trip.</p>"
      ],
      [
        "offer",
        "Compare the amount you would actually receive",
        "<p>A spot chart shows market prices. A resale offer reflects buying rates, eligible weight and any adjustments applied to your piece. Ask each buyer for those numbers in writing. If the item turns out to be white gold, see the <a href=\"/blogs/white-gold-ring-valuation-guide\">white gold ring valuation guide</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20109,
    "slug": "top-10-countries-to-buy-cheapest-gold",
    "title": "Where Is Gold Cheaper? Compare Jewellery Prices Across Countries",
    "category": "Gold rates",
    "description": "Compare the same purity, weight and item type after exchange fees, making charges, taxes and applicable customs costs.",
    "excerpt": "Compare the same purity, weight and item type after exchange fees, making charges, taxes and applicable customs costs. A shop quote alone cannot establish the cheapest country.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-purchase-selection.webp",
    "imageAlt": "Gold jewellery selection illustration",
    "keywords": [
      "which country cheapest gold",
      "gold purchase price by country",
      "best time to buy gold in India"
    ],
    "sections": [
      [
        "compare",
        "Build an all-in comparison",
        "<p>Ask for a written quote that separates gold weight and purity from making charges and taxes. Convert each total to rupees using the exchange rate and fees you would actually pay. For online prices, confirm what is included and whether the item quoted matches what you would buy.</p>"
      ],
      [
        "timing",
        "Use the same method for seasonal offers",
        "<p>When comparing festival or monthly offers in India, work from the final invoice total. Record the underlying gold rate and which charges are discounted. For an overseas purchase, check current <a href=\"/blogs/import-gold-to-india\">passenger customs guidance</a> and ask about buyback terms before relying on a lower quoted price.</p>"
      ]
    ]
  }),
  article({
    "id": 20110,
    "slug": "import-gold-to-india",
    "title": "How to Import Gold from Dubai to India: NRI Customs Rules",
    "category": "Gold rates",
    "description": "Bringing gold from Dubai to India? Check NRI passenger limits, duty-free jewellery allowances, customs duty and documents for a later sale.",
    "excerpt": "If you bring gold from Dubai or Vietnam to India, check your eligibility, time abroad and the form of gold. The duty-free jewellery allowance and the duty-paid passenger limit have different conditions. Keep the invoice and declare dutiable gold to Customs.",
    "modifiedAt": "2026-12-28",
    "readMinutes": 3,
    "publishedAt": "2026-12-17",
    "image": "/experience-documentation.webp",
    "imageAlt": "Documents used in a gold transaction",
    "keywords": [
      "importing gold in India",
      "passenger gold jewellery customs"
    ],
    "sections": [
      ["related-question", "Should you declare a gold bar at an Indian airport?", "<p>If you are arriving from the USA with a gold bar, declare it to Customs and use the red channel for dutiable goods. Carry the invoice and details of the bar. Failure to declare can lead to seizure and penalties. Check the <a href=\"https://www.cbic.gov.in/resources/htdocs-cbec/frequently_asked_questions_faqs.pdf\">CBIC passenger guidance</a> before travelling.</p>"],
      [
        "nri-gold-limit",
        "How much gold can an NRI carry to India?",
        "<p>Under the Baggage Rules, 2026, a resident or tourist of Indian origin who has lived abroad for more than one year may qualify for a special duty-free jewellery allowance. The limit is 40 g for an eligible female passenger and 20 g for other eligible passengers. This allowance does not cover gold bullion. Check <a href='https://www.cbic.gov.in/resources/htdocs-cbec/frequently_asked_questions_faqs.pdf'>CBIC’s passenger FAQs, questions 48–51</a>.</p><p>For duty-paid gold, an eligible passenger of Indian origin or a valid Indian passport holder returning after at least six months abroad may bring up to 1 kg, subject to the notification’s conditions. Duty must be paid in convertible foreign currency. The 1 kg limit is not a duty-free allowance. Check the <a href='https://mumbaicustomszone3.gov.in/import-guidelines-for-gold-valuable'>Mumbai Customs gold import guidelines</a> before travelling.</p>"
      ],
      [
        "customs-duty",
        "What customs duty applies to gold from Dubai or Vietnam?",
        "<p>Buying gold abroad does not by itself establish an allowance. Tell Customs your travel dates, the type of gold, its weight and value. Ask which passenger provision and rate apply on your arrival date. Check the current notifications linked by Customs because rates can change. Declare dutiable goods. Use the red channel if you need to pay duty on arrival or are carrying gold bullion. Check CBIC’s passenger FAQs for the rules on advance payment and declaration. These passenger rules cover baggage, not commercial shipments.</p>"
      ],
      [
        "resale",
        "Can I sell Dubai gold in India?",
        "<p>For a resale enquiry, keep the original invoice, evidence of lawful import and any duty receipt. Ask the buyer to confirm whether it accepts your item and what proof of ownership it needs. The offer depends on the tested purity and eligible gold weight. Check <a href='/services/sell-gold'>how Aryan evaluates old gold</a> before arranging a visit.</p>"
      ],
      [
        "details",
        "Gather the details Customs may need",
        "<p>Record whether the items are used personal jewellery, new purchases, coins or bars. Keep the invoice or proof of earlier ownership and note the weight and declared value. The applicable treatment can depend on eligibility, length of stay abroad and the type of goods. Start with the <a href=\"https://www.cbic.gov.in/resources/htdocs-cbec/frequently_asked_questions_faqs.pdf\">CBIC passenger baggage FAQs</a> and verify the rule in force for your travel date.</p>"
      ],
      [
        "arrival",
        "Ask Customs before assuming an allowance applies",
        "<p>If you are unsure how to declare your gold, ask Customs at the point of arrival or obtain clarification in advance. Keep declaration and payment records where applicable. If you later request a resale valuation, retain those records alongside the purchase invoice and check <a href=\"/documents\">what to bring to an Aryan branch</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20111,
    "slug": "bank-gold-locker-charges",
    "title": "Bank Locker Charges for Gold Jewellery: What to Compare",
    "category": "Gold loans",
    "description": "Compare annual rent for the same locker size and branch location, plus setup and other charges shown in the agreement.",
    "excerpt": "Compare annual rent for the same locker size and branch location, plus setup and other charges shown in the agreement.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/experience-security.webp",
    "imageAlt": "Secure handling illustration",
    "keywords": [
      "gold locker charges",
      "bank locker rent"
    ],
    "sections": [
      [
        "cost",
        "Request the current tariff for your location",
        "<p>Ask the branch to confirm the available sizes, annual rent, setup charges and any fees triggered by additional visits or late payment. A quoted tariff for another city or locker size may give a different total. Keep the applicable schedule and signed agreement with your records. <a href=\"https://sbi.co.in/\">SBI</a> publishes service charges and locker information through its official website and branches.</p>"
      ],
      [
        "access",
        "Check access before planning a valuation",
        "<p>Confirm locker access hours, joint access procedures and the identification needed to retrieve the jewellery. Arrange retrieval and inventory the items before taking them for valuation. If a lender already holds the items as collateral, use the <a href=\"/blogs/pledged-gold-lender-closure-quote-checklist\">pledged-gold closure checklist</a> to plan the release.</p>"
      ]
    ]
  }),
  article({
    "id": 20112,
    "slug": "sovereign-gold-bond",
    "title": "Sovereign Gold Bonds: How to Check Your Series and Redemption Dates",
    "category": "Gold investment",
    "description": "Look up the exact series and issue date in your holding statement, then check the RBI notices for that series before planning redemption.",
    "excerpt": "Look up the exact series and issue date in your holding statement, then check the RBI notices for that series before planning redemption.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-gold-bars.webp",
    "imageAlt": "Gold bars",
    "keywords": [
      "sovereign gold bond",
      "SGB redemption"
    ],
    "sections": [
      [
        "series",
        "Identify the bond series from your records",
        "<p>Find the series, issue date and identifier in your certificate or holding statement. Use the <a href=\"https://rbi.org.in/Scripts/BS_SwarnaBharat.aspx\">RBI Sovereign Gold Bonds page</a> and the latest redemption notice for the series. Ask your holding institution or broker about the process that applies to your form of holding.</p>"
      ],
      [
        "compare",
        "Keep bond redemption separate from jewellery valuation",
        "<p>Check the notice for the applicable dates and the redemption calculation for your series. If you are comparing it with selling physical gold, collect a separate quote based on the jewellery’s measured purity and eligible weight. For jewellery prices, see <a href=\"/gold-rate\">Aryan’s published rates</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20113,
    "slug": "gst-on-gold-jewellery",
    "title": "GST on Gold Jewellery: How to Read a Purchase or Exchange Bill",
    "category": "Gold rates",
    "description": "Review the gold value, making charges, tax and any exchange credit on the final invoice.",
    "excerpt": "Review the gold value, making charges, tax and any exchange credit on the final invoice. Ask the seller how the taxable value was calculated for your transaction.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/gold-purchase-detail.webp",
    "imageAlt": "Gold jewellery purchase detail",
    "keywords": [
      "GST on gold jewellery",
      "gold exchange invoice"
    ],
    "sections": [
      [
        "invoice",
        "Read the amount before and after exchange credit",
        "<p>Ask for a written breakdown of the new piece’s metal value and making charges, and verify how any old-gold credit is shown. Match the pieces, purity and weights on the ticket with the invoice. Use the <a href=\"https://cbic-gst.gov.in/sectoral-faq.html\">CBIC sectoral GST guidance</a> and confirm the current treatment with the invoicing seller or your tax adviser for your circumstances.</p>"
      ],
      [
        "quote",
        "Compare an exchange with a stand-alone sale",
        "<p>Ask what you would pay after applying the exchange credit. Separately ask how much a buyer would pay for the old piece as a stand-alone sale. If you plan to buy the same replacement either way, compare the resulting amount out of pocket. See the <a href=\"/blogs/22k-gold-selling-price-vs-exchange-credit\">worked exchange-credit guide</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20114,
    "slug": "gold-bangle-weight-calculation",
    "title": "How to Estimate Gold Bangle Weight for a Resale Quote",
    "category": "Gold weights",
    "description": "Weigh each bangle separately and record whether the number includes stones, clasps or other fittings.",
    "excerpt": "Weigh each bangle separately and record whether the number includes stones, clasps or other fittings. For resale, use the eligible gold weight confirmed by the buyer.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/buy-old-gold.webp",
    "imageAlt": "Old gold jewellery",
    "keywords": [
      "gold bangles weight",
      "gold bangle weight calculation",
      "gold rings weight"
    ],
    "sections": [
      [
        "measure",
        "Start with the pieces you want to sell",
        "<p>Count the items and note what is detachable. For example, if two bangles are 12 g and 14 g on the scale, the gross total is 26 g. If you plan to keep one item, ask for a quote on the other by itself. The gross total helps check the inventory before testing.</p>"
      ],
      [
        "record",
        "Keep weight and purity on the same line",
        "<p>Write down which piece was tested, what purity was found, and what weight was used in the offer. Pieces of different tested purities need separate estimates. Enter the confirmed values in the <a href=\"/gold-rate-calculation\">gold calculator</a>. If one bangle is damaged, read the <a href=\"/blogs/sell-broken-gold-bangles\">broken-bangle valuation checklist</a>.</p>"
      ]
    ]
  }),
  article({
    "id": 20115,
    "slug": "top-10-gold-jewellery-brands-in-india",
    "title": "How to Compare Gold Jewellery Brands in India",
    "category": "Gold purity",
    "description": "Compare jewellery brands using written details for the same piece type, purity and weight.",
    "excerpt": "Compare jewellery brands using written details for the same piece type, purity and weight. Check making charges, warranty and buyback terms before choosing.",
    "readMinutes": 2,
    "publishedAt": "2026-12-17",
    "image": "/faq-jewellery.webp",
    "imageAlt": "Jewellery display illustration",
    "keywords": [
      "gold jewellery brands in India",
      "types of gold in India"
    ],
    "sections": [
      [
        "wear",
        "Compare what you would actually buy",
        "<p>Ask for the weight, stated purity, design details and what the store includes in the price. If two items look similar, confirm whether one includes stones or hollow sections. Check the hallmark and how the invoice itemises both the metal and any separate charges.</p>"
      ],
      [
        "sell",
        "Ask what happens if you later exchange or sell it",
        "<p>Request the shop’s own written buyback and exchange terms before paying. Ask how a missing invoice, changes to the piece or an outside purchase affects those terms. If you later compare independent buyers, use the <a href=\"/blogs/compare-old-gold-buyers-with-itemised-quotes\">itemised quote checklist</a>.</p>"
      ]
    ]
  }),
  article({
    id: 20054,
    slug: "how-to-check-a-gold-purity-test-before-selling",
    title: "What to Ask About a Gold Purity Test Before You Sell",
    seoTitle: "Gold Purity Test Before Selling Jewellery | Aryan Gold Buyers",
    category: "Gold purity",
    description: "Know what to ask about test locations, solder and mixed components before a gold buyer uses a purity reading to price your jewellery.",
    excerpt: "Ask which part of the jewellery was tested and how the reading will be used in your quote. If the piece contains solder or different metals, ask whether the evaluator needs to test another spot.",
    imageAlt: "Gold jewellery",
    readMinutes: 3,
    keywords: ["gold purity test", "how to check gold purity before selling", "old gold jewellery testing"],
    sections: [
      ["what-was-tested", "Ask where the evaluator tested the piece", `
        <p>A chain, clasp and repaired joint can have different compositions. Point out any repairs and replaced parts you know of. Ask the evaluator to show you the test location and explain which components the result represents.</p>
        <p>A surface reading describes the area tested. If plating or mixed construction is suspected, ask what further checks would help and whether they could mark or alter the item. Ask the evaluator to explain the procedure before you agree to it.</p>`],
      ["record-the-reading", "Record the purity reading alongside the weight", `
        <p>Write down the measured purity, the gross weight and the weight used for the quote. Check whether the purity is written as a percentage, a fineness or a karat figure. If several pieces were grouped, ask whether the evaluator assessed each one separately.</p>
        <p>Use the <a href="/gold-rate-calculation">gold calculator</a> once you have the eligible weight and purity. Compare its assumptions with the figures on your offer.</p>`],
      ["compare-tests", "Ask how the buyer handles different readings", `
        <p>If two readings differ, ask the evaluator what could explain the difference and which reading applies to each part. Keep your notes if you want another offer. Use the <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">itemised quote checklist</a> to compare both offers or <a href="/branches#branch-map">contact an Aryan branch</a> before you travel.</p>`],
    ],
  }),
  article({
    id: 20055,
    slug: "how-long-is-old-gold-valuation-quote-valid",
    title: "How Long Is an Old Gold Valuation Quote Valid?",
    seoTitle: "How Long Is a Gold Buyer’s Quote Valid? | Aryan",
    category: "Gold rates",
    description: "Ask when an old gold quote expires, which figures can change and how to compare offers quoted on different days.",
    excerpt: "Ask the buyer for an expiry date and time. An offer can change when the buying rate moves or after another inspection. Keep the weight, purity and quoted rate so you can tell which figure changed.",
    imageAlt: "Gold bars",
    readMinutes: 3,
    keywords: ["gold valuation quote validity", "old gold selling rate today", "how long is a gold quote valid"],
    sections: [
      ["get-an-expiry-time", "Ask for the expiry date and time", `
        <p>A rate you see online is a reference. Ask whether the offer for your jewellery is held until a stated time and what could change it. If you intend to return later, ask whether a fresh inspection or rate check will be needed.</p>
        <p>Before you revisit, check <a href="/gold-rate">Aryan’s published gold rates</a> and call to confirm whether your earlier quote is still available.</p>`],
      ["compare-quotes", "Compare the amount you would receive", `
        <p>Suppose one buyer used an illustrative rate of ₹6,000 per gram for 10 g, while another quoted ₹6,100 per gram for 9.8 g at the same purity. The line values are ₹60,000 and ₹59,780 before any separate deductions. The higher rate gives a smaller offer in this example because the eligible weight is lower.</p>
        <p>For quotes made on different days, record the time, purity, eligible weight, rate and any deductions. Use the <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">itemised quote checklist</a> to compare the figures on the same basis.</p>`],
      ["take-a-copy", "Keep a copy before you leave", `
        <p>Ask whether the buyer can share the offer and its terms in writing. If you choose to sell, confirm the final amount and payment method before completing the sale. The <a href="/blogs/sell-gold-payment-and-transaction-record">payment and transaction checklist</a> explains what to keep for your records.</p>`],
    ],
  }),
  article({
    id: 20050,
    slug: "sell-single-gold-earring",
    title: "Can You Sell a Single Gold Earring?",
    seoTitle: "Sell a Single Gold Earring: What to Bring | Aryan",
    category: "Gold purity",
    description: "Lost one gold earring? Learn what to bring for a valuation and how stones, detachable backs and screw posts can affect the quote.",
    excerpt: "You can ask a gold buyer to assess one earring on its own. Bring any pieces you still have, including the back if it came with the earring. The quote depends on the tested metal and eligible weight of the parts you choose to sell.",
    readMinutes: 3,
    image: "/journal-pexels/sell-single-gold-earring.webp",
    imageAlt: "A person holding ornate gold-toned earrings",
    imageCreditUrl: "https://www.pexels.com/photo/precious-golden-earrings-19205145/",
    keywords: ["sell old gold jewellery", "where to sell gold jewelry", "gold jewellery buyers", "sell a single gold earring"],
    sections: [
      ["keep-parts-together", "Bring the earring and its original back", `
        <p>Keep the front, post and backing together. If the original back was lost and you replaced it, point this out. An evaluator may distinguish between the earring itself and a component made from another metal.</p>`],
      ["check-stones-and-hinges", "Ask which parts count toward the gold weight", `
        <p>An earring with a stone, enamel or a hinge can weigh more on the scale than the weight used in a gold offer. Ask what would need to be removed for assessment, what the procedure involves and whether you can keep the stones or other parts. Agree on any work before the buyer begins.</p>`],
      ["compare-one-item", "Request a quote for the one piece", `
        <p>If you bring other jewellery too, ask for the earring to appear on its own line. That lets you decide whether to sell it separately. Review <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">what an itemised quote should show</a> or <a href="/branches#branch-map">contact your nearest Aryan branch</a> before you visit.</p>`],
    ],
  }),
  article({
    id: 20051,
    slug: "sell-gold-necklace-with-stones",
    title: "Selling a Gold Necklace With Stones? Check the Weight Used",
    seoTitle: "Sell a Gold Necklace With Stones | Aryan Gold Buyers",
    category: "Gold purity",
    description: "Check how gemstone charms, beads, thread and removable parts affect the weight used in a gold necklace valuation.",
    excerpt: "Tell the evaluator which pieces of the necklace you want to keep. Then ask for the total scale weight, eligible gold weight and any separate offer for the stones or detachable components.",
    readMinutes: 3,
    image: "/journal-pexels/sell-gold-necklace-with-stones.webp",
    imageAlt: "Gold-coloured necklace with gemstone charms on a display bust",
    imageCreditUrl: "https://www.pexels.com/photo/elegant-gold-necklace-with-gemstone-charms-on-display-38774780/",
    keywords: ["gold jewelry selling price", "sell old gold jewellery", "sell gold chain", "sell gold necklace with stones"],
    sections: [
      ["separate-the-charm", "Identify what you want to sell first", `
        <p>If the pendant detaches and you want to keep it, hand over the chain separately. If you are considering selling both, ask the buyer to assess and quote each part. Mention any charms you added later and any repairs you know about.</p>`],
      ["gross-and-eligible-weight", "Ask for the two weight figures", `
        <p>A necklace may weigh 20 g on the scale, while the evaluator uses 17 g in the gold quote after accounting for other materials. Ask how the difference was established and whether you can see the excluded parts or measurement. An offer for any gemstones may be handled separately.</p>`],
      ["handle-stones-carefully", "Agree on the handling before any removal", `
        <p>Ask whether the buyer can give an estimate while the stones are still in place and what would change after removal. If you want to retain stones or a charm, confirm how they will be returned. See the <a href="/blogs/sell-gold-chain-clasp-and-pendant-valuation">chain and pendant checklist</a> or use the <a href="/gold-rate-calculation">gold calculator</a> once you know the eligible weight.</p>`],
      ["compare-necklace-options", "Compare the offer with the pendant attached and removed", `
        <p>If the pendant can be detached, ask for a chain-only quote and an itemised quote for the chain and pendant. Check what changes in the eligible weight and whether either offer includes a separate value for gemstones. You can then compare the price difference against keeping the pendant.</p>
        <p>If the charm is fixed, ask what handling is needed before deciding. Read the <a href="/blogs/sell-gold-chain-clasp-and-pendant-valuation">chain clasp and pendant guide</a> for questions about repaired or replaced components.</p>`],
    ],
  }),
  article({
    id: 20052,
    slug: "prepare-inherited-gold-jewellery-for-valuation",
    title: "How to Prepare Inherited Gold Jewellery for Valuation",
    seoTitle: "Inherited Gold Jewellery Valuation Checklist | Aryan",
    category: "Selling gold",
    description: "Prepare inherited jewellery for an assessment by sorting each piece, gathering any available records and asking the branch what it needs.",
    excerpt: "List inherited jewellery piece by piece before booking a valuation. Separate anything you intend to keep. If records are incomplete or more than one person has an interest in the items, confirm who can authorise a sale before proceeding.",
    readMinutes: 3,
    image: "/journal-pexels/prepare-inherited-gold-jewellery-for-valuation.webp",
    imageAlt: "Open jewellery case with rings and necklaces",
    imageCreditUrl: "https://www.pexels.com/photo/black-jewelry-box-with-rings-and-necklace-14882422/",
    keywords: ["where to sell old gold jewelry", "sell gold without bill", "sell old gold jewellery", "inherited gold jewellery valuation"],
    sections: [
      ["inventory-first", "Make an inventory before visiting", `
        <p>Record the piece type, any marks you can read and whether it has stones or detachable parts. Keep old receipts or repair notes with the matching item. A photograph of the items before the visit can help you match the written quote to your inventory afterwards.</p>`],
      ["records-and-consent", "Ask what records the branch needs", `
        <p>Call the branch and explain which records are available. Ask what identification and ownership information it requires for a sale. If ownership or who can authorise a sale is unclear, resolve that before committing to a transaction. Use the <a href="/blogs/old-gold-missing-invoice-visit-checklist">missing-invoice guide</a> to prepare for the call.</p>`],
      ["get-itemised-values", "Request a separate valuation for each piece", `
        <p>An original set can include pieces of different gold grades or later repairs. A separate quote makes it easier to compare items and keep family pieces aside. <a href="/branches#branch-map">Find an Aryan branch</a> to ask about an in-person assessment.</p>`],
    ],
  }),
  article({
    id: 20053,
    slug: "gold-plated-jewellery-vs-gold-resale",
    title: "Gold-Plated Jewellery vs Gold: What Can You Sell?",
    seoTitle: "Gold-Plated Jewellery vs Gold Resale Value | Aryan",
    category: "Gold purity",
    description: "Find out why gold plating and colour do not establish resale value, and what to ask when you have a mix of plated and gold jewellery.",
    excerpt: "Gold-plated jewellery has a layer of gold over a different base material. A buyer cannot apply a solid-gold per-gram rate to the full piece. If the material is uncertain, separate it from items with clear records and ask how the evaluator will confirm what it is.",
    readMinutes: 3,
    image: "/journal-pexels/gold-plated-jewellery-vs-gold-resale.webp",
    imageAlt: "Gold-plated jewellery displayed on a white surface",
    imageCreditUrl: "https://www.pexels.com/photo/elegant-gold-plated-jewelry-on-white-background-38909350/",
    keywords: ["gold jewellery buyers", "sell gold jewellery", "gold jewelry selling price", "gold-plated jewellery resale value"],
    sections: [
      ["look-for-descriptions", "Check the seller’s description", `
        <p>An old receipt or product description may identify plating or the metal underneath. Wear or uneven colour can give you a reason to ask questions, but appearance alone does not establish the metal or its purity. Bring the record if you still have it.</p>`],
      ["separate-before-testing", "Separate uncertain pieces from the main lot", `
        <p>Put pieces you suspect are plated in a separate pouch. Ask the buyer which pieces it will test and whether testing could leave a mark. If an item is excluded, ask for the reason so you can confirm that the gold quote only covers the eligible pieces.</p>`],
      ["understand-price-basis", "Ask what weight and purity the offer uses", `
        <p>For pieces confirmed as gold, ask for the tested grade and eligible weight. If a ring is pale in colour and you are unsure whether it is white gold, see our <a href="/blogs/white-gold-ring-valuation-guide">white gold valuation guide</a>. Use the <a href="/services/sell-gold">Aryan gold valuation guide</a> to understand the assessment before you visit.</p>`],
    ],
  }),
  article({
    id: 20045,
    slug: "sell-broken-gold-bangles",
    title: "Can You Sell Broken Gold Bangles? What to Bring",
    seoTitle: "Sell Broken Gold Bangles: Valuation Guide | Aryan",
    category: "Gold purity",
    description: "Find out what to bring when selling a broken, hollow or repaired gold bangle, and how to check which weight the buyer uses.",
    excerpt: "Take a broken gold bangle and any loose pieces you still have to the valuation. Keep fragments from different items separate. The buyer needs to check the gold content and the weight that qualifies for the offer, especially if the bangle contains a spring, filling or mixed metals.",
    readMinutes: 3,
    image: "/journal-pexels/sell-broken-gold-bangles.webp",
    imageAlt: "Decorative gold bangles on display",
    imageCreditUrl: "https://www.pexels.com/photo/elegant-gold-bangles-and-jewelry-on-display-37485314/",
    keywords: ["sell old gold jewellery", "sell gold jewellery", "where to sell old gold jewelry"],
    sections: [
      ["sort-loose-parts", "Keep broken pieces with the right bangle", `
        <p>Put each bangle and its detached parts in a separate pouch. If you know a clasp or spring was replaced, mention it before the test. You can bring a purchase or repair record if one is available. If the invoice is missing, use the <a href="/blogs/old-gold-missing-invoice-visit-checklist">missing-invoice checklist</a> before visiting.</p>`],
      ["solid-hollow-filled", "Ask how a hollow or filled bangle is assessed", `
        <p>A hollow shape and a filled construction raise different questions. Ask whether the buyer has identified any filler or non-gold fittings and how those parts affect the eligible weight. If a test requires opening or marking a piece, ask what that involves and agree before the evaluator proceeds.</p>`],
      ["check-the-fragment-quote", "Ask for each bangle to be listed separately", `
        <p>Confirm whether the quote covers only the broken pieces or also includes an intact matching bangle. Check the tested purity and weight on each line. For a second offer, take the same set of pieces so you can make a fair comparison. <a href="/services/sell-gold">Check the Aryan gold valuation process</a> and <a href="/branches#branch-map">find a branch nearby</a>.</p>`],
      ["other-unmatched-pieces", "What if there are unmatched pieces in the same pouch?", `
        <p>Group the bangle fragments on their own. A loose earring can be assessed on a separate line, which makes it easier to see what each item contributes. Read the <a href="/blogs/sell-single-gold-earring">single gold earring checklist</a> if the matching piece is missing.</p>`],
    ],
  }),
  article({
    id: 20046,
    slug: "how-much-will-i-get-selling-old-gold",
    title: "How Much Will I Get If I Sell My Old Gold?",
    seoTitle: "How Much Will I Get If I Sell Gold? | Aryan",
    category: "Gold rates",
    description: "Estimate old gold sale proceeds using eligible weight, tested purity and your buyer’s rate. Compare a worked example with your final quote.",
    excerpt: "Multiply each item’s eligible gold weight by the buyer’s per-gram rate for its tested purity. Add the line amounts and check any adjustments against the final payout. If all you have is the total weight from a scale, treat the result as an early estimate.",
    readMinutes: 3,
    image: "/journal-pexels/how-much-will-i-get-selling-old-gold.webp",
    imageAlt: "Person using a calculator and notebook at a desk",
    imageCreditUrl: "https://www.pexels.com/photo/a-person-sitting-a-wooden-table-with-a-notepad-and-laptop-using-a-calculator-6963847/",
    keywords: ["if i sell my gold how much will i get", "sell gold value calculator", "sell gold price per gram"],
    sections: [
      ["paid-weight", "Start with the weight the buyer pays for", `
        <p>List the items separately and record any hallmark or fineness shown on your paperwork. A scale reading for a piece with stones includes the whole item. Ask what weight the buyer would use after inspecting the stones, clasps and other fittings. Use the <a href="/gold-rate-calculation">gold value calculator</a> once you have an estimate of the eligible weight.</p>`],
      ["example-old-gold", "Work through a two-item example", `
        <p>Suppose a chain has 6 g of eligible 22K gold and a ring has 2 g of eligible 18K gold. At illustrative rates of ₹8,000 per gram for the chain and ₹6,500 per gram for the ring, the line estimates are ₹48,000 and ₹13,000. The total is ₹61,000 before any adjustments. Those figures demonstrate the calculation. Use the <a href="/gold-rate">dated gold rates</a> to start a current estimate.</p>`],
      ["final-amount", "Reconcile the estimate with the final amount", `
        <p>If an offer differs from your estimate, ask whether the rate changed, which part of the weight was excluded, or whether testing found a different grade. If the buyer quotes per 10 g, divide by 10 before multiplying by the gram weight. Use the <a href="/blogs/sell-gold-payment-and-transaction-record">payment and receipt checklist</a> if you accept an offer.</p>`],
      ["when-material-is-uncertain", "What if you are unsure which items are gold?", `
        <p>Set uncertain pieces aside before entering weights into the calculator. The estimate assumes the metal weight and purity entered are eligible for a gold quote. Our <a href="/blogs/gold-plated-jewellery-vs-gold-resale">gold-plated jewellery guide</a> explains what to ask if you are unsure what an item is made of.</p>`],
      ["changing-one-input", "How one extra gram changes your estimate", `
        <p>At an illustrative buying rate of ₹8,000 per gram, moving from 6 g to 7 g of eligible weight changes the estimate from ₹48,000 to ₹56,000. If the full item weighs 7 g but only 6 g is eligible after assessment, use the 6 g figure for that grade.</p>
        <p>Write down the tested purity and eligible weight for each piece before using the <a href="/gold-rate-calculation">gold value calculator</a>. Keep separate rows for different purities so you can check the totals against an itemised offer.</p>`],
    ],
  }),
  article({
    id: 20047,
    slug: "where-to-sell-gold-coins-compare-quotes",
    title: "Where Can You Sell Gold Coins? How to Compare Quotes",
    seoTitle: "Where to Sell Gold Coins and Compare Prices | Aryan",
    category: "Selling gold",
    description: "Compare a coin dealer, a jeweller and a gold buyer using the same coin weight, fineness, buyback terms and final payment amount.",
    excerpt: "Start with a shop that confirms it assesses your type of gold coin. If you can contact the original seller, ask whether it offers a buyback and what conditions apply. Compare that quote with a second buyer’s offer for the same coin, using the same weight and fineness.",
    readMinutes: 3,
    image: "/journal-pexels/krugerrand-gold-coins.webp",
    imageAlt: "South African Krugerrand gold bullion coins on a dark surface",
    imageCreditUrl: "https://www.pexels.com/photo/close-up-photo-of-gold-round-coins-8442423/",
    keywords: ["where to sell gold coins", "gold coin dealers near me", "sell gold coin for cash", "gold coin selling price"],
    sections: [
      ["choose-who-to-call", "Ask who assesses your type of coin", `
        <p>Tell the shop whether the coin is bullion, commemorative or of uncertain origin. Ask what paperwork it needs, whether it assesses coins from other sellers and whether it quotes for the metal or also considers collectible value. If you suspect a coin is collectible, get an appropriate appraisal before accepting a metal-only offer.</p>`],
      ["compare-per-coin", "Compare each coin individually", `
        <p>If you want to sell both a 5 g coin and a 10 g coin, request a separate line for each. Ask the buyer to confirm the fineness and the rate applied. If one shop quotes a combined figure and another offers to buy only one coin, compare the matching line before choosing.</p>`],
      ["check-before-opening", "Ask before opening a sealed coin", `
        <p>Keep the original invoice or certificate if available and check whether the evaluator needs to open the packaging for testing. See the <a href="/blogs/selling-gold-coins-original-packaging-checklist">sealed gold coin checklist</a> before proceeding. For an Aryan valuation, <a href="/branches#branch-map">contact the nearest branch</a> and describe the coin before you travel.</p>`],
      ["reconcile-per-gram-and-per-coin", "How to compare a per-gram rate with a per-coin offer", `
        <p>Suppose one buyer gives a per-gram rate for the coin’s confirmed fineness and a second buyer offers a single figure for the whole coin. Multiply the first rate by the eligible weight and confirm whether the buyer makes any adjustments. Compare the resulting net amount with the second offer for that same coin.</p>
        <p>Check that neither quote assumes the weight of the outer case. If the coin is sealed, ask how the buyer will verify the item before you approve opening it.</p>`],
    ],
  }),
  article({
    id: 20048,
    slug: "gold-loan-vs-selling-old-gold",
    title: "Gold Loan or Sell Old Gold? What Changes for the Owner",
    seoTitle: "Gold Loan vs Selling Old Gold | Aryan Gold Buyers",
    category: "Gold loans",
    description: "Understand how an outright gold sale differs from pledging jewellery for a loan, including ownership, repayment and release steps.",
    excerpt: "A gold sale transfers ownership in return for the agreed payment. A gold loan uses jewellery as collateral and has repayment terms. If the jewellery is already pledged, ask the lender for the current closure amount and its release procedure before you make arrangements to sell.",
    readMinutes: 3,
    image: "/journal-pexels/gold-loan-vs-selling-old-gold.webp",
    imageAlt: "Open planner with a pen and coffee on a desk",
    imageCreditUrl: "https://www.pexels.com/photo/open-planner-with-pen-and-coffee-on-desk-29509431/",
    keywords: ["cash against gold near me", "sell gold for money", "sell pledged gold", "pledged gold release"],
    sections: [
      ["keep-or-sell", "Decide whether you want the jewellery back", `
        <p>If retaining a particular item matters, read the loan agreement and ask what you must repay and by when to collect the jewellery. If you are considering a sale, ask the buyer for the exact price and identify which pieces you are willing to part with. Consider keeping sentimental items separate from anything being assessed.</p>`],
      ["compare-figures", "Compare the sale offer and the loan terms separately", `
        <p>For a loan, check the amount you would receive, the total cost to repay, due dates and what the agreement says happens if you miss a payment. For a sale, check the final amount payable and the items it covers. If someone uses the phrase “cash against gold,” ask whether the transaction is a purchase or a loan.</p>`],
      ["already-pledged", "Start with the lender if your gold is already pledged", `
        <p>Ask for the payoff figure through your planned settlement date, the collection branch and the documents needed for release. The <a href="/blogs/how-to-release-pledged-gold">pledged-gold release guide</a> lists the details to confirm. If you already have the jewellery in hand and want an outright offer, see <a href="/services/sell-gold">Aryan’s gold selling process</a>.</p>`],
    ],
  }),
  article({
    id: 20049,
    slug: "cash-for-gold-near-me-call-before-visit",
    title: "Cash for Gold Near Me? What to Ask Before You Visit",
    seoTitle: "Cash for Gold Near Me: Call-Ahead Checklist | Aryan",
    category: "Branch visit guides",
    description: "Calling a gold buyer near you? Check which items it can assess, what documents to bring, branch hours and how payment would be made.",
    excerpt: "Before you visit a gold buyer near you, confirm it assesses the items you have, ask what records you need, and check the branch’s hours. If an advert says “cash for gold,” confirm the actual payment method before relying on it.",
    readMinutes: 3,
    image: "/journal-pexels/cash-for-gold-near-me-call-before-visit.webp",
    imageAlt: "A Bengaluru street market, shown for illustration",
    imageCreditUrl: "https://www.pexels.com/photo/vibrant-street-market-in-bengaluru-india-40004836/",
    keywords: ["cash for gold near me", "sell gold for cash near me", "gold selling shop near me", "where can i sell gold for cash near me"],
    sections: [
      ["describe-items", "Describe your items on the call", `
        <p>Say whether you have a chain, ring, coins or a mixed lot. Mention stones, damaged pieces and any items you want assessed separately. Ask which original records to bring, especially if the purchase invoice is missing. See <a href="/documents">Aryan’s document checklist</a> before you set out.</p>`],
      ["confirm-branch-hours", "Check the address, hours and appointment details", `
        <p>Confirm that the listing is for the specific branch you plan to visit and check opening hours for that day. Use the <a href="/branches#branch-map">Aryan branch locator</a> for directions. If you cannot travel, ask whether a <a href="/services/doorstep-valuation">doorstep assessment</a> is available for your PIN code.</p>`],
      ["confirm-payment", "Ask what the buyer means by cash for gold", `
        <p>Confirm the permitted payment method, when the funds would be available and what receipt you would receive. Ask if you can review a written offer before deciding. Use the <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">gold buyer comparison guide</a> if you plan to get more than one quote.</p>`],
      ["three-questions-to-ask", "Three questions to ask when you call", `
        <ol><li>Can you assess my type of jewellery, and what documents should I bring?</li><li>Can I review the tested purity, eligible weight and final offer before deciding?</li><li>If I accept the offer, how and when will I be paid?</li></ol>
        <p>If you are choosing between two locations, confirm travel time, opening hours and whether you need an appointment. Use the <a href="/branches#branch-map">Aryan branch locator</a> to check the address of the location you plan to visit.</p>`],
    ],
  }),
  article({
    id: 20042,
    slug: "sell-gold-ring-resale-value",
    title: "How to Sell a Gold Ring and Check Its Resale Value",
    seoTitle: "Sell a Gold Ring: Resale Value and Quote Checklist | Aryan",
    category: "Gold purity",
    description: "Selling a plain, repaired or stone-set gold ring? Check the eligible weight, tested purity and what happens to any stone before accepting an offer.",
    excerpt: "To estimate what you might receive for a gold ring, use the weight the buyer accepts as gold and the buying rate for its tested purity. For a stone-set ring, ask whether the stone is excluded, valued separately or can be returned before you agree to any removal.",
    readMinutes: 3,
    image: "/journal-pexels/sell-gold-ring-resale-value.webp",
    imageAlt: "Gold ring with a gemstone on soft fabric",
    imageCreditUrl: "https://www.pexels.com/photo/golden-ring-under-cloth-17368718/",
    keywords: ["sell gold ring", "gold jewelry selling price", "where to sell gold jewelry"],
    sections: [
      ["plain-or-stone-set", "Check what the buyer will weigh", `
        <p>A plain ring is easier to compare across quotes because it has fewer separate parts. A ring with a stone, an insert or a replacement setting may have a gross weight that differs from the eligible metal weight. Ask the evaluator what is included and whether the stone needs to be removed. If you want to keep it, confirm the removal method and any cost before giving permission.</p>`],
      ["mark-and-repairs", "Show the hallmark and any repairs", `
        <p>Bring an invoice or repair record if you have one. Tell the evaluator whether the band has been resized, soldered or fitted with a new setting. Ask which part was tested and what purity goes on the quote. If the ring is white gold, see <a href="/blogs/white-gold-ring-valuation-guide">how a white gold ring is assessed</a>.</p>`],
      ["compare-ring-quotes", "Compare what you would actually receive", `
        <p>Suppose one quote uses 4 g of eligible 18K gold and another uses 3.6 g for the same ring. Ask what accounts for the difference before comparing the total. Check the per-gram buying rate, any separate stone value or adjustments, and the final amount. Use the <a href="/gold-rate-calculation">gold resale calculator</a> for an estimate or <a href="/branches#branch-map">find an Aryan branch</a> to ask about an assessment.</p>`],
    ],
  }),
  article({
    id: 20043,
    slug: "digital-gold-selling-price-vs-physical-gold",
    title: "Digital Gold Selling Price vs Selling Physical Gold",
    seoTitle: "Digital Gold Selling Price vs Physical Gold | Aryan",
    category: "Gold rates",
    description: "Check where to find a digital gold sell quote, what to confirm before selling in an app, and how that differs from a quote for jewellery or coins.",
    excerpt: "For an app-based digital gold balance, look for the current sell quote in the app or provider account that holds it. For a physical item such as a gold coin or ring, a buyer assesses the item itself. The two quotes can use different units, fees and settlement terms.",
    readMinutes: 3,
    image: "/journal-pexels/digital-gold-selling-price-vs-physical-gold.webp",
    imageAlt: "Person holding a smartphone at a desk with a laptop",
    imageCreditUrl: "https://www.pexels.com/photo/photo-of-person-holding-mobile-phone-4050451/",
    keywords: ["digital gold selling price today", "digital gold selling price", "digital gold buy and sell", "sell physical gold"],
    sections: [
      ["find-the-app-sell-price", "Find the sell quote in your account", `
        <p>Check the sell screen for the exact quantity you want to sell, the unit used and how long the quote remains valid. Compare the net amount shown before confirming with the expected settlement timing. If the app offers online sale and physical delivery, check the terms for each separately.</p>`],
      ["know-the-product", "Check what kind of gold product you hold", `
        <p>An app balance marketed as digital gold is a different product from a gold ETF or an Electronic Gold Receipt. SEBI’s <a href="https://www.sebi.gov.in/media-and-notifications/press-releases/nov-2025/caution-to-public-regarding-dealing-in-digital-gold-_97676.html">public notice on digital gold</a> explains the distinction and the risks attached to products outside its regulatory framework. Confirm the product name and provider in your account terms.</p>`],
      ["sell-physical-gold", "How a physical gold quote works", `
        <p>If you already hold a physical coin or piece of jewellery, ask what documentation the buyer needs and which weight and purity the buyer will use. Check the <a href="/blogs/selling-gold-coins-original-packaging-checklist">gold coin selling checklist</a> for coins or the <a href="/services/sell-gold">Aryan physical gold valuation process</a> for jewellery. An Aryan branch valuation is for physical items. Get the sell quote for an app balance from its provider.</p>`],
    ],
  }),
  article({
    id: 20044,
    slug: "18k-vs-24k-gold-selling-rate",
    title: "18K vs 24K Gold Selling Rate Per Gram",
    seoTitle: "18K vs 24K Gold Selling Rate Per Gram | Aryan",
    category: "Gold rates",
    description: "Compare 18K jewellery and 24K gold on the same per-gram basis. Use tested fineness and eligible metal weight to estimate the value of each item.",
    excerpt: "To compare 18K and 24K selling rates, use the buyer’s per-gram rate for each tested grade and multiply by the eligible weight for that grade. If you only have a fine-gold benchmark, first convert each item to its fine-gold equivalent.",
    readMinutes: 3,
    image: "/journal-pexels/18k-vs-24k-gold-selling-rate.webp",
    imageAlt: "Black-and-white close-up of stacked gold bars",
    imageCreditUrl: "https://www.pexels.com/photo/elegant-black-and-white-gold-bars-on-currency-29336327/",
    keywords: ["18k gold selling price today", "gold selling rate today 18 carat", "24 carat gold selling rate today", "24k gold selling price today", "sell gold price per gram"],
    sections: [
      ["match-the-rate-to-the-grade", "Match the rate to the tested fineness", `
        <p>An 18K item tested at 750 fineness contains 75% gold by metal weight. A bar tested at 999 contains 99.9%. Use the actual tested grade. If the buyer quotes a separate per-gram rate for each grade, apply that rate directly to the eligible metal weight and ask which adjustments, if any, apply to the offer.</p>`],
      ["worked-weight-example", "Compare two same-weight items", `
        <p>For a 10 g item tested at 750, the fine-gold equivalent is 7.50 g. For a 10 g bar tested at 999, it is 9.99 g. These examples assume all 10 g is eligible metal in each item. A ring with stones may require a lower eligible weight. If you have only a fine-gold benchmark, multiply it by the fine-gold equivalent to get an indicative metal value.</p>`],
      ["todays-selling-rate", "Check today’s rate and the final quote", `
        <p>Check the date and unit on the <a href="/gold-rate">published gold rates</a>, then estimate the value with the <a href="/gold-rate-calculation">gold calculator</a>. For mixed items, ask the buyer to list each grade separately before adding up the total. Compare the <a href="/blogs/22k-gold-selling-price-vs-exchange-credit">22K and 916 selling rate guide</a> if your jewellery is marked 916.</p>`],
    ],
  }),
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
        <p>The owner uses the <a href="/branches#branch-map">branch locator</a> and takes the item and the available purchase records to an <a href="/services/sell-gold">in-person gold valuation</a>. She reviews the weight, purity and amount payable. An illustrative offer of ₹11,000 would contribute to the bill, leaving ₹17,000 to cover from the arrangements already made.</p>`],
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
        <p>They ask when payment will arrive and keep the transaction record with their savings notes. To prepare for an assessment, see <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">how to compare itemised gold offers</a> and <a href="/branches#branch-map">find an Aryan Gold Buyers branch</a>. Check the <a href="/services/sell-gold">gold selling process</a> for details on what to bring.</p>`],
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
        <p>Read the <a href="/documents">documents checklist</a>, especially if an old purchase bill is missing. If Bommanahalli is inconvenient from your starting point, compare locations in the <a href="/branches#branch-map">branch locator</a> by PIN code.</p>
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
    excerpt: "To find a place to sell gold near you in Bangalore, search by neighbourhood or PIN code, then confirm the branch hours and what to bring. Request an itemised offer if you may sell only some of your gold.",
    readMinutes: 2,
    image: "/journal-pexels/sell-gold-in-bangalore.webp",
    imageAlt: "Jewellery display inside a shop",
    imageCreditUrl: "https://www.pexels.com/photo/dimly-lit-indoor-jewelry-store-with-display-29767167/",
    keywords: ["sell gold in Bangalore", "where to sell gold in Bangalore", "old gold buyers Bengaluru"],
    sections: [
      ["choose-the-branch", "Choose your branch by neighbourhood", `
        <p>Check the <a href="/sell-gold-bengaluru">Bengaluru branch list</a> for the locality that suits you. If you are searching from South Bengaluru, check the <a href="/branches/karnataka/bengaluru/jayanagar">Jayanagar branch</a>. For west Bengaluru, check <a href="/branches/karnataka/bengaluru/vijayanagar">Vijayanagar</a>. Use the <a href="/branches#branch-map">branch locator</a> to compare directions from your PIN code. For a visit to Jalahalli, check the <a href="/branches/karnataka/bengaluru/head-office">head office address and directions</a>. If you are travelling across the city, confirm the branch name in your appointment so you can use the matching map directions.</p>`],
      ["prepare-the-visit", "Bring the items and records you want reviewed", `
        <p>Bring the actual jewellery, coins or other eligible items. If a set includes something you plan to keep, point it out before the evaluation. Separate items with different invoices so the evaluator can match each record to the right piece. Review the <a href="/documents">Aryan documents checklist</a> and call ahead if the original bill is missing.</p>`],
      ["use-the-quote", "Check the quote before accepting it", `
        <p>Record the tested purity, weight used and buying rate for each item. Ask how stones or fittings were handled and confirm the final amount, payment method and timing. If you searched for cash for gold, ask which payment method is available for your transaction before accepting the quote. Read <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">how to compare itemised quotes</a> if you plan to get another valuation. If you cannot travel, check <a href="/services/doorstep-valuation">doorstep coverage</a> for your PIN code.</p>
        <p>If you are visiting Jayanagar, see <a href="/blogs/sell-gold-near-jayanagar-8th-block">the Jayanagar 8th Block visit guide</a>.</p>`],
      ["compare-branch-and-home", "When is a branch visit easier than doorstep valuation?", `
        <p>Choose a branch visit if you plan to get two offers on the same day or want to discuss a missing bill before arranging an appointment. Before leaving, confirm the branch address and opening hours. If travel is difficult, ask the doorstep team to confirm service at your PIN code.</p>
        <p>For either appointment, make a list of the pieces you intend to sell and mark which pieces you only want valued. Review the <a href="/blogs/cash-for-gold-near-me-call-before-visit">questions to ask before visiting a gold buyer</a>.</p>`],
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
      ["compare-a-second-quote", "What to take from T. Nagar to a second valuation", `
        <p>Ask for the tested grade, eligible weight and rate to be written separately for each item. If a piece was excluded, make a note of why. Take the same jewellery to the next buyer and compare each line so a different set of items does not distort the totals.</p>
        <p>Check the date and time on any rate you use as a reference. See the <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">gold buyer comparison guide</a> for an example of why a higher per-gram rate can still produce a lower offer.</p>`],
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
        <p>Loan settlement tells you what was due to the lender. Sale value depends on the tested purity, eligible weight and buying rate at a separate appraisal. If you need help arranging release before a valuation, contact the <a href="/services/release-pledged-gold">Aryan pledged-gold team</a> to discuss eligibility and the documents it can review.</p>
        <p>See our guide to <a href="/blogs/gold-loan-vs-selling-old-gold">comparing a gold loan with an outright gold sale</a>.</p>`],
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
    title: "70 Gram Gold Price Today in India: 24K, 22K and 18K",
    seoTitle: "70 Gram Gold Price Today in India: 24K, 22K and 18K",
    category: "Gold weights",
    description: "See today’s 70 gram gold price in India for 24K, 22K and 18K gold. Compare Aryan’s published rates per gram and the estimated value of 70 g.",
    excerpt: "For 70 grams of gold in India, multiply the rate per gram for your purity by 70. The table below uses Aryan’s latest published rates. For jewellery, deduct stones and other non-gold parts before estimating the offer.",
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
    title: "70 Gram Gold Jewellery: How to Price a Mixed Lot",
    seoTitle: "70 Gram Gold Jewellery: How to Price a Mixed Lot",
    category: "Gold weights",
    description: "See how to estimate the price of 70 grams of mixed gold jewellery. Separate the pieces by purity and subtract the weight of stones and fittings.",
    excerpt: "A 70 g jewellery lot can contain different pieces, grades and non-gold components. Start by listing the pieces and their recorded weights, then calculate by the eligible weight for each tested grade.",
    quickAnswer: "For a 70 g mixed lot, list the pieces and keep separate totals for gold of different tested purities. If all 70 grams are eligible gold of the same purity, multiply 70 by the matching per-gram rate. For mixed jewellery, calculate each purity group separately.",
    readMinutes: 2,
    image: "/journal-pexels/70-gram-gold-price-today-guide-334.webp",
    imageAlt: "Assorted gold-coloured jewellery on a table",
    imageCreditUrl: "https://www.pexels.com/photo/golden-jewelry-on-table-12320900/",
    keywords: ["70 grams gold jewellery", "70 gram mixed gold estimate", "70 gram gold price guide"],
    sections: [
      ["make-an-item-list", "Make an item list before checking the total", `
        <p>For example, a lot might contain bangles recorded at 32 g, a plain chain at 18 g and a stone-set necklace at 20 g. These illustrative invoice weights add to 70 g. They do not establish a standard weight for those items or tell you how much of the full lot will be eligible.</p>`],
      ["group-items-for-the-quote", "Group items after their purity is known", `
        <p>Ask which items were tested and whether any part of the necklace was excluded from the weight used. If the bangles and chain show the same tested purity, their eligible weights can be grouped. If the necklace is a different grade, make a separate calculation. Keep the item list so you can see where the quoted total comes from.</p>
        <p>For example, if 50 g is eligible 22K gold and 20 g is eligible 18K gold, multiply 50 by the 22K rate and 20 by the 18K rate, then add the results. If part of the 70 g is stone or other material, use the lower eligible weight confirmed at valuation. Check the timestamp on the <a href="/gold-rate">published gold rate page</a> before estimating.</p>`],
      ["plan-a-partial-sale", "Ask for separate offers if you want to keep a piece", `
        <p>If you only want to sell the bangles and chain, request a quote for those pieces. Keep the necklace out of that estimate. Use the <a href="/blogs/70-gram-gold-price-today">published rate guide</a> for a starting figure and see <a href="/blogs/selling-part-of-a-gold-jewellery-set">how to organise a partial sale</a>.</p>
        <p>To estimate each group by its tested purity, use <a href="/gold-rate-calculation">the gold value calculator</a>.</p>`],
    ],
  }),
  article({
    id: 20026,
    slug: "gold-rate-weekends-bank-holidays",
    title: "Does the Gold Rate Change on Saturday and Sunday in India?",
    seoTitle: "Does Gold Rate Change on Saturday and Sunday in India?",
    category: "Gold rates",
    description: "Does the gold rate change on Sunday? IBJA publishes no weekend rates. See which date to check on Saturday, Sunday or a holiday before selling gold.",
    excerpt: "IBJA publishes no new gold rate on Saturday or Sunday in India. Check the latest dated rate, usually Friday’s. A buyer’s offer can still change because the buying rate, purity and net gold weight affect the quote.",
    modifiedAt: "2026-12-28",
    readMinutes: 2,
    image: "/journal-pexels/gold-rate-weekends-bank-holidays.webp",
    imageAlt: "Calendar with a pen",
    imageCreditUrl: "https://www.pexels.com/photo/a-black-and-white-calendar-with-a-pen-on-top-28353121/",
    keywords: ["gold rate on bank holidays", "gold rate weekends bank holidays", "does gold rate change on sunday"],
    sections: [
      ["sunday-gold-rate", "Does the gold rate change on Sunday?", `
        <p>No new IBJA opening or closing rate is published on Sunday. If Friday was a Central Government holiday, use the last available publication before Friday. Check the date and purity on <a href="/gold-rate">Aryan’s published rates</a> before estimating your gold’s value.</p>`],
      ["check-the-publication-date", "Will the gold rate change on Saturday?", `
        <p>IBJA does not publish a Saturday benchmark. A shop may still update its own buying offer. Ask which rate per gram applies to your jewellery and when the quote expires. A local bank holiday does not automatically mean IBJA has paused publication. Check the <a href="https://www.ibjarates.com/">official IBJA rates and schedule</a>.</p>`],
      ["separate-hours-and-payment", "Check branch hours and payment timing separately", `
        <p>Aryan Gold Buyers branches open Monday to Saturday, 9:30 AM to 6:00 PM, and close on Sundays. Check <a href="/branches">branch hours and directions</a> before a holiday visit. Ask when payment will be available if you decide to sell.</p>`],
      ["after-the-holiday", "Check for a newer rate after the holiday", `
        <p>If you wait until the next working day, look for a fresh timestamp on the <a href="/gold-rate">published rates page</a>. If you compare quotes from different days, compare the rate date alongside the purity and weight. See the <a href="/blogs/weekend-gold-valuation-india">weekend visit guide</a> for a checklist you can use before leaving home.</p>`],
    ],
  }),
  article({
    id: 20027,
    slug: "tola-to-gram-converter",
    title: "Tola to Gram Converter: How Many Grams in 1 Tola of Gold?",
    seoTitle: "Tola to Gram Converter: 1 Tola Gold in Grams | Aryan",
    category: "Gold weights",
    description: "1 tola of gold is about 11.6638 grams. Convert tola or tulam to grams, check 10 tola in grams and use the result to estimate your gold’s value.",
    excerpt: "1 tola of gold weighs about 11.6638 grams. 10 tola weigh 116.638 grams. If your jeweller uses tulam or thulam to mean standard tola, 1 tulam is also about 11.6638 grams. Enter any weight below to convert it.",
    modifiedAt: "2026-12-28",
    readMinutes: 2,
    image: "/journal-pexels/tola-to-gram-converter.webp",
    imageAlt: "Calculator and handwritten figures",
    imageCreditUrl: "https://www.pexels.com/photo/bookkeeper-writing-down-on-paper-while-using-calculator-4476375/",
    keywords: ["tola to gram converter", "1 tola in grams", "2 tola gold in grams"],
    sections: [
      ["convert-standard-tola", "How to convert tola and tulam to grams", `
        <p>Multiply the number of standard tola by 11.6638038, then round the result. For example, 10 tola × 11.6638038 = 116.638038 g, displayed as 116.638 g. If your receipt says tulam, check that the seller uses the standard tola weight. A pavan or savaran is 8 g on our calculator.</p>
        <p>Half a tola is approximately 5.8319 g, one tola is 11.6638 g, and two tola are 23.3276 g. To convert grams to tola, divide the gram weight by 11.6638. For example, 10 grams of gold is about 0.8574 tola, and 20 grams is about 1.7147 tola. Use the printed unit on your receipt and check with the issuer if the wording is unclear. <a href="https://www.mmtcpamp.com/blog/blog-detail/1-tola-gold-into-gram">MMTC-PAMP’s explanation of tola conversion</a></p>`],
      ["enter-the-result-in-grams", "Enter the converted weight in grams mode", `
        <p>After converting, enter the result into the <a href="/gold-rate-calculation">Aryan calculator</a> in grams mode. For a normal one-tola entry, that means entering approximately 11.6638 grams. If the invoice uses pavan, use its own 8 g conversion or the pavan setting.</p>`],
      ["check-what-the-bill-weighs", "Check whether the bill records the jewellery’s total weight", `
        <p>The unit conversion tells you the same mass in grams. It leaves the gold purity and any non-gold components to be assessed separately. See the <a href="/blogs/gold-weight-conversion-chart">gold weight conversion chart</a> for other units used on jewellery bills.</p>`],
    ],
  }),
  article({
    id: 20028,
    slug: "gold-weight-conversion-chart",
    title: "1 Sovereign Gold in Grams: Savaran and Pavan Chart",
    seoTitle: "1 Sovereign Gold in Grams: Savaran and Pavan Chart",
    category: "Gold weights",
    description: "How many grams are in 1 sovereign of gold? Use the 8 g jewellery conversion chart for 10, 50, 100 and 160 sovereigns, savaran and pavan.",
    excerpt: "1 sovereign of gold equals 8 grams when your jewellery bill uses the 8 g convention. Multiply by 8 to convert sovereigns to grams. At this weight, 10 sovereigns equal 80 g, 50 equal 400 g, 100 equal 800 g and 160 equal 1,280 g. The same conversion applies to savaran and pavan billed at 8 g each.",
    modifiedAt: "2026-12-28",
    readMinutes: 2,
    image: "/journal-pexels/gold-weight-conversion-chart.webp",
    imageAlt: "Calculator and reference figures on a desk",
    imageCreditUrl: "https://www.pexels.com/photo/office-desk-with-calculator-and-financial-report-33175669/",
    keywords: ["1 sovereign gold in grams", "50 sovereign gold in grams", "gold weight conversion chart", "pavan to grams chart", "sovereign to grams", "savaran in grams"],
    sections: [
      ["related-question", "How many grams is 10 savaran?", "<p>At 8 g per savaran, 10 savaran equals 80 grams. If your bill uses savara or savaram, check the unit weight before multiplying. For the price, multiply 80 by the current rate per gram for that purity.</p>"],
      ["weight-reference", "How many grams are in 1 sovereign of gold?", `
        <table><caption>Savaran, pavan and sovereign to grams at 8 g per unit</caption>
          <thead><tr><th scope="col">Sovereigns, savaran or pavan</th><th scope="col">Grams</th></tr></thead>
          <tbody><tr><td>0.5</td><td>4 g</td></tr><tr><td>1</td><td>8 g</td></tr><tr><td>1.5</td><td>12 g</td></tr><tr><td>5</td><td>40 g</td></tr><tr><td>10</td><td>80 g</td></tr><tr><td>20</td><td>160 g</td></tr><tr><td>25</td><td>200 g</td></tr><tr><td>30</td><td>240 g</td></tr><tr><td>50</td><td>400 g</td></tr><tr><td>100</td><td>800 g</td></tr><tr><td>160</td><td>1,280 g</td></tr></tbody></table><table><caption>Standard tola to grams</caption><thead><tr><th scope="col">Tola</th><th scope="col">Approximate grams</th></tr></thead><tbody><tr><td>0.5 standard tola</td><td>5.8319 g</td></tr><tr><td>1 standard tola</td><td>11.6638 g</td></tr><tr><td>2 standard tola</td><td>23.3276 g</td></tr></tbody></table>
        <p>To convert grams back to sovereigns, divide by 8. For example, 40 g ÷ 8 = 5 sovereigns. Use this conversion only when the bill defines a sovereign as 8 g. For a sovereign coin or a bill with an unclear unit, use the stated weight on the document or get the item weighed.</p>`],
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
        <p>If you have several bars, label your own notes so you can tell which quoted amount belongs to which bar. Ask the buyer to confirm which items it can assess. BIS publishes a <a href="https://www.bis.gov.in/wp-content/uploads/2024/09/List-of-BIS-Licensed-Gold-Refineries-2024.pdf">list of licensed gold refineries and mints (PDF)</a>.</p>`],
      ["confirm-testing", "Ask what testing requires before opening a sealed bar", `
        <p>Ask whether the evaluator can begin with the sealed bar and what happens if it needs to be tested outside the pack. Agree on what handling is involved before a seal is opened. If the bar has a case, holder or attachment, ask which weight will be used in the offer.</p>
        <p>You can check Aryan’s <a href="/documents">documents checklist</a> and call ahead with the bar’s details. The <a href="/branches#branch-map">branch locator</a> shows the address and visit information.</p>`],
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
        <p>Repeat which pieces you are willing to sell and ask the branch to confirm the final amount for that selection. Check that any piece you decided to keep is excluded from the transaction. The <a href="/services/sell-gold">Sell Gold page</a> explains what to bring if you choose to visit.</p>
        <p>See our guide to <a href="/blogs/sell-broken-gold-bangles">selling a broken or hollow gold bangle</a>.</p>`],
      ["match-selected-pieces-to-the-receipt", "How to confirm you are selling only the selected pieces", `
        <p>Lay out the pieces you want to keep and those you want quoted separately. For pieces that match visually, use a simple description such as “bangle with clasp” or “earring with missing back.” Ask the evaluator to use those descriptions on the quote.</p>
        <p>Before accepting payment, point out the individual pieces you agreed to sell and check that the receipt lists those pieces. If a single earring is included, use the <a href="/blogs/sell-single-gold-earring">single-earring valuation checklist</a> for questions about its back or post.</p>`],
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
        <p>Write down the rate per gram, tested purity, eligible weight and final amount on each quote. If one buyer used total weight and the other assessed a smaller weight after accounting for non-gold parts, ask how both figures were obtained. For more help reading the breakdown, see <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">how to compare itemised gold offers</a>.</p>
        <p>See our guide to <a href="/blogs/how-much-will-i-get-selling-old-gold">working out your total gold sale estimate</a>.</p>`],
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
        <p>To ask about a specific location before travelling, use the <a href="/branches#branch-map">Aryan Gold Buyers branch locator</a>.</p>`],
      ["check-the-confirmation", "What to check when payment is confirmed", `
        <p>Before leaving, match the transaction amount to the final quote and confirm that the receipt identifies the pieces you sold. If payment is by bank transfer, confirm which details the buyer needs and ask for the transaction reference or expected settlement time.</p>
        <p>If you sell only part of a set, make sure the record excludes the pieces you kept. Keep your copy of the itemised quote together with the transaction record.</p>`],
    ],
  }),
  article({
    id: 20001,
    slug: "gold-fixing-benchmark-vs-jewellery-quote",
    title: "Gold Fixing Explained: London Gold Fix Times in India",
    seoTitle: "Gold Fixing Explained: London Gold Fix Times in India",
    category: "Gold rates",
    description: "See London gold fixing times in India for summer and winter, who sets the benchmark and how IBJA rates differ from a jewellery offer.",
    excerpt: "Gold fixing sets a benchmark price through a London auction twice on auction days. In India, the auctions start at 4 pm and 8:30 pm IST during British Summer Time, or 4:30 pm and 9 pm IST when London uses GMT. Indian buyers use local rates, purity and weight to calculate jewellery offers.",
    readMinutes: 3,
    image: "/journal-pexels/gold-fixing-benchmark-vs-jewellery-quote.webp",
    imageAlt: "Stacks of gold-coloured coins",
    imageCreditUrl: "https://www.pexels.com/photo/stacks-of-gold-coins-collection-5805712/",
    keywords: ["gold fixing", "gold price benchmark", "gold jewellery selling rate"],
    sections: [
      ["what-gold-fixing-means", "What does gold fixing mean?", `
        <p>In price reports, gold fixing usually refers to the process behind the LBMA Gold Price, a benchmark for gold delivered in London. ICE Benchmark Administration administers the auction. The price is set at 10:30 a.m. and 3:00 p.m. London time on auction days and is quoted in US dollars per troy ounce.</p>
        <p>Those scheduled prices are snapshots. The market can move between auctions. If you see a headline with a time attached, check whether it names the London benchmark, an intraday market price or a rate published in India. <a href="https://www.lbma.org.uk/prices-and-data/about-lbma-dauly-auction-prices">LBMA’s daily auction price guide</a></p>`],
      ["india-fixing-times", "What time is the London gold fix in India?", `
        <p>India stays on IST all year. London changes clocks, so the same auction starts half an hour later in India when the UK returns to GMT.</p>
        <ul><li>British Summer Time (BST): 10:30 am and 3 pm in London correspond to 4 pm and 8:30 pm IST.</li>
        <li>Greenwich Mean Time (GMT): 10:30 am and 3 pm in London correspond to 4:30 pm and 9 pm IST.</li></ul>
        <p>These are auction start times. The final price depends on when the auction ends. Check the <a href="https://www.lbma.org.uk/prices-and-data/about-lbma-dauly-auction-prices">LBMA auction schedule</a> for publication days.</p>`],
      ["india-gold-price", "Who fixes the gold price in India?", `
        <p>There is no single nationwide price for every jewellery sale. IBJA publishes Indian benchmarks by purity. A buyer sets its own offer. For a 22K chain, compare the 916 benchmark with the buyer’s 22K rate in the same unit. Check <a href="/gold-rate">today’s indicative gold rates</a> before asking for a valuation.</p>`],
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
        <p>When you get the quote, record the pieces included, the measured weight, tested purity and buying rate. Check these four details before comparing it with a second quote. If you are ready to bring the necklace in, <a href="/branches#branch-map">find an Aryan Gold Buyers branch</a> and confirm its hours.</p>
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
        <p>Ask whether the team can assess the piece, which identification it requires and whether anything else is needed to proceed with a sale. Keep records for different items separate, especially if some pieces still have bills. Once the team has explained the next step, use the <a href="/branches#branch-map">branch locator</a> for the address and hours. The <a href="/services/sell-gold">Sell Gold page</a> explains how weight, purity and the rate are used in the valuation.</p>`],
      ["family-jewellery-records", "What if the jewellery came from a family collection?", `
        <p>Make a simple item list and pair any available receipts with the right pieces before calling the branch. See the <a href="/blogs/prepare-inherited-gold-jewellery-for-valuation">inherited jewellery valuation checklist</a> for ways to organise the items and clarify who can authorise a sale.</p>`],
      ["available-records-for-a-gift", "What if the gold was a gift and you never had the invoice?", `
        <p>Explain that the item was a gift when you contact the branch. Tell the team what you actually have, such as the original packaging, a repair receipt or an old valuation note. Ask whether those records are useful and which identification or other documents the branch needs.</p>
        <p>Keep the matching items and paperwork together. If there is any uncertainty about who can authorise the sale, settle that before agreeing to a transaction. Review the <a href="/documents">valuation document checklist</a> before travelling.</p>`],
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
        <p>Coins and bullion have their own hallmarking scheme in India. Keep any documentation your coin came with, and ask how its purity will be verified for the quote. <a href="https://www.bis.gov.in/wp-content/uploads/2024/09/List-of-BIS-Licensed-Gold-Refineries-2024.pdf">BIS list of licensed gold refineries and mints (PDF)</a></p>`],
      ["packed-and-loose-coins", "Ask how sealed and loose coins are evaluated", `
        <p>If you have a sealed coin, call ahead to ask whether the buyer can assess it in the pack and when opening it would be required. If it is loose, bring any invoice or certificate that identifies it. If a coin is set into a pendant or bezel, point out the mount so the evaluator can explain how it will be accounted for. Avoid cleaning or changing the item before the visit.</p>`],
      ["ask-for-itemised-quote", "Compare quotes coin by coin", `
        <p>For each coin, ask which weight, purity and per-gram rate the buyer used. Confirm the final amount and payment method, including any adjustment listed on the quote. If you believe an unusual coin may have collector value, consider a specialist appraisal before accepting a quote based on gold content alone.</p>
        <p>Check <a href="/gold-rate">Aryan’s published rates</a> before visiting, and use the <a href="/branches#branch-map">branch locator</a> to check where to bring the coins. Confirm acceptance of your specific item with the branch first.</p>`],
      ["online-or-in-person", "Can you start a gold coin sale online?", `
        <p>An online enquiry can help confirm whether a buyer assesses coins and what documents to bring. For a coin in your possession, confirm how and where the buyer examines it before relying on a price. If you mean an app balance, see the <a href="/blogs/digital-gold-selling-price-vs-physical-gold">digital gold selling price guide</a>.</p>
        <p>See our guide to <a href="/blogs/where-to-sell-gold-coins-compare-quotes">finding a buyer and comparing gold coin offers</a>.</p>`],
    ],
  }),
  article({
    id: 20007,
    slug: "white-gold-ring-valuation-guide",
    title: "White Gold Resale Value in India: 18K Ring Valuation",
    seoTitle: "White Gold Resale Value in India: 18K Ring Valuation",
    category: "Gold purity",
    description: "White gold has resale value. An 18K white gold ring contains 75% gold by weight in the alloy. Ask for the tested purity and the weight after.",
    excerpt: "White gold has resale value. An 18K white gold ring contains 75% gold by weight in the alloy. Ask for the tested purity and the weight after excluding stones before comparing offers.",
    readMinutes: 3,
    image: "/journal-pexels/white-gold-ring-valuation-guide.webp",
    imageAlt: "Gemstone rings shown for illustration",
    imageCreditUrl: "https://www.pexels.com/photo/elegant-gold-and-diamond-rings-in-minimalist-setting-30541187/",
    keywords: ["resale value of white gold", "white gold selling rate", "white gold resale value", "sell white gold jewellery", "18k gold selling price today"],
    sections: [
      ["resale-answer", "Does white gold have resale value in India?", "<p>A 7 g ring with 1 g of stones leaves 6 g of metal. If it tests as 18K, that contains 4.5 g of fine gold. Use 6 g with an 18K rate or 4.5 g with a fine-gold rate. Ask whether the quote includes any separate value for the stones. Check <a href=\"/gold-rate\">today\u2019s indicative rates</a>.</p>"],
      ["white-gold-selling-rate", "Is there a separate white gold selling rate?", `
        <p>For a plain white gold ring, start with the buying rate for the ring’s tested karat and multiply it by the eligible metal weight. In a stone-set ring, ask whether the weight used in the quote excludes stones and other non-gold parts. Compare the final amount payable after any adjustments. The <a href="/gold-rate">published gold rates</a> are a reference. Ask for the rate and offer for your actual item.</p>
        <p>If you are weighing offers from gold buyers near you, use our <a href="/blogs/compare-old-gold-buyers-with-itemised-quotes">guide to comparing gold-buying quotes</a>. Use the <a href="/branches#branch-map">Aryan branch locator</a> to check where you can ask about a valuation.</p>`],
      ["white-gold-colour", "Start with karat and fineness", `
        <p>White gold is a gold alloy. Some pieces have a rhodium finish, and appearance alone cannot establish karat or distinguish it from another pale metal. Show the evaluator any marking or invoice, and mention if the ring was resized or replated. Ask how the material and purity are confirmed. Use the <a href="/blogs/how-to-check-a-gold-purity-test-before-selling">purity test checklist</a> to record which part of the ring was checked and how the reading affects the quote. <a href="https://4cs.gia.edu/en-us/blog/buying-guide-white-yellow-rose-gold-engagement-rings/">GIA’s guide to gold alloys and finishes</a></p>
        <p>A verified 750 grade means 750 parts gold per thousand, the fineness used for 18K under BIS hallmarking. Two pieces of the same tested purity and eligible weight contain the same estimated amount of gold, whether the alloy looks white or yellow. <a href="https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/?lang=en">BIS gold hallmarking FAQ</a></p>`],
      ["stones-and-settings", "Find out whether the quoted weight includes the stone", `
        <p>The scale reading for a ring with a centre stone includes the whole piece. Ask which parts are included in the gold weight, whether the stone is valued separately and what handling the assessment involves. If you intend to retain the stone, tell the evaluator before agreeing to any work on the ring.</p>
        <p>For an example, suppose the complete ring weighs 6 g but 5 g is assessed as 18K metal. That is equivalent to about 3.75 g of fine gold. With a matching 18K per-gram rate, use 5 g directly. If you are working from a fine-gold rate, use the fine-gold equivalent instead.</p>`],
      ["compare-the-offer", "Ask for a breakdown you can compare", `
        <p>Record the tested grade, weight used, applied rate and any amount attributed to other components. Then compare the final offer with any other quote for the same ring. Use the <a href="/gold-rate-calculation">Aryan Gold Buyers calculator</a> for an estimate and see <a href="/how-it-works">how an in-person assessment works</a>.</p>`],
      ["selling-other-rings", "Selling a ring of a different colour?", `
        <p>If you are comparing quotes for a plain gold band, a repaired ring or a ring with a removable stone, use the <a href="/blogs/sell-gold-ring-resale-value">gold ring resale checklist</a>.</p>`],
    ],
  }),
  article({
    id: 20008,
    slug: "22k-gold-selling-price-vs-exchange-credit",
    title: "22K Gold Rate Today: Price per Gram and 10 Grams",
    seoTitle: "22K Gold Rate Today: Price per Gram and 10 Grams",
    category: "Gold rates",
    description: "Check today’s indicative 22 carat gold price per gram, calculate the value of 10 grams and compare a cash offer with jewellery exchange credit.",
    excerpt: "Check today’s 22K gold rate per gram on Aryan’s gold rates page. Multiply the 22 carat rate by 10 for the indicative price of 10 grams. For old jewellery, use the tested gold weight and compare the final cash offer with the cost of exchanging it.",
    readMinutes: 3,
    image: "/journal-pexels/22k-gold-selling-price-vs-exchange-credit.webp",
    imageAlt: "Gold-coloured bracelets displayed on stands",
    imageCreditUrl: "https://www.pexels.com/photo/elegant-display-of-gold-bracelets-on-stands-37401926/",
    keywords: ["22 carat gold exchange rate", "22 carat gold selling price", "916 gold selling rate today"],
    sections: [
      ["today-22k-rate", "What is today’s 22 carat gold price?", `
        <p>Open <a href="/gold-rate">today’s gold rates</a> and read the 22K row. For 10 grams, multiply that per-gram price by 10. For example, at an illustrative ₹11,000 per gram, 10 grams would be worth ₹1,10,000 before any adjustments.</p>
        <p>If a 10 g ring contains 1 g of stones, the same example gives ₹99,000 for 9 g of gold assuming the metal tests as 22K. Ask the buyer to confirm the weight, purity and final payment. When comparing a local quote, check the city, time and whether the price is for buying new jewellery or selling old gold.</p>`],
      ["match-the-gold-grade", "Check the rate’s purity and unit", `
        <p>BIS pairs 22K with 916 fineness in its gold jewellery hallmarking grades. If a quote shows a 916 rate, confirm whether it is per gram or per 10 g and whether it applies to your item’s measured gold weight. When the starting rate already represents 916 gold, use it with that grade’s eligible weight. <a href="https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/?lang=en">BIS gold hallmarking FAQ</a></p>`],
      ["compare-the-two-offers", "Compare the final out-of-pocket amounts", `
        <p>Imagine a retailer quotes ₹80,000 in exchange credit and ₹1,15,000 as the full price of a replacement piece. You would pay ₹35,000 after the credit. If a separate buyer offers ₹78,000 for the old piece and another shop quotes ₹1,10,000 for a comparable replacement, your net outlay would be ₹32,000. The larger exchange credit in this example results in the higher overall cost.</p>
        <p>Use these figures only to understand the arithmetic. If you are shopping for a replacement, compare pieces of equivalent weight, purity and specifications. Get the total price for each piece in writing, including applicable charges.</p>`],
      ["four-numbers-to-write-down", "Write down four numbers before deciding", `
        <ol><li>The eligible old-gold weight used in the quote.</li><li>The per-gram rate for the tested grade.</li><li>The final amount payable to you or the credit usable against a purchase.</li><li>The complete price of any replacement you are considering.</li></ol>
        <p>Check <a href="/gold-rate">Aryan Gold Buyers’ published rates</a> and their timestamp. If you want to understand what an outright sale would pay, see <a href="/services/sell-gold">how to bring your items for a valuation</a>.</p>`],
      ["key-rates", "Checking the 22 carat gold selling rate today?", `
        <p>For 22 carat or 916 gold, check the date of the <a href="/gold-rate">published rate</a> and whether the buyer quotes per gram or per 10 g. For a mixed lot, see how to compare the <a href="/blogs/18k-vs-24k-gold-selling-rate">18K and 24K selling rates per gram</a>.</p>`],
      ["compare-the-balance-due", "Worked example of cash sale versus exchange", `
        <p>Suppose a buyer offers ₹42,000 for your old jewellery. A jeweller offers ₹44,000 in exchange credit toward a new piece priced at ₹58,000 after all charges. You would pay ₹14,000 at that shop. If you sold the old item for ₹42,000 and found the same new item for ₹55,000 after charges, your out-of-pocket cost would be ₹13,000. Both figures are illustrative.</p>
        <p>Ask for the final invoice amount, the credit applied and the balance payable. If you are only selling the old item, use the <a href="/blogs/how-much-will-i-get-selling-old-gold">old gold proceeds guide</a> to check the valuation figures.</p>`],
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
        <p>Aryan Gold Buyers is an independent option for a second valuation. <a href="/services/sell-gold">See how to sell old gold with Aryan</a> or <a href="/branches#branch-map">find an Aryan branch near you</a> to compare an offer for the same pieces.</p>`],
      ["compare-like-for-like", "Get both quotes for the same items", `
        <p>If you bring two chains and a ring, ask each buyer to quote the same three pieces. Keep a note of any item excluded from an offer. Ask whether every piece was tested and whether any piece was assigned a different purity. These details matter even when the totals look close.</p>
        <p>Use the <a href="/branches#branch-map">Aryan Gold Buyers branch locator</a> to find a location and see <a href="/how-it-works">how the assessment is explained</a> before getting a second quote.</p>`],
      ["worked-comparison", "Compare the final amount alongside the rate", `
        <p>Suppose one quote uses an eligible weight of 10 g at an illustrative rate of ₹9,000 per gram, giving ₹90,000 before any adjustments. Another uses 9.5 g at ₹9,200 per gram, giving ₹87,400. The second quote uses a higher rate and gives a lower starting total. Ask both buyers why the eligible weights differ before treating either as the better offer.</p>
        <p>Record when each quote was issued, the net amount payable and when the payment is expected. If a buyer quotes a rate per 10 g, convert it to a per-gram figure before comparing it with the other offer. The <a href="/gold-rate">published rates page</a> gives you a dated reference for your calculation.</p>`],
      ["questions-after-the-quote", "Ask what changed before making a decision", `
        <p>If a quote changes during the visit, ask whether the buyer updated the rate, measured a different weight or revised the purity after another test. For a lot with several items, request an itemised breakdown and confirm which pieces the final price covers. Check the <a href="/services/sell-gold">Sell Gold page</a> for what to bring and which steps to expect.</p>
        <p>See <a href="/blogs/cash-for-gold-near-me-call-before-visit">what to ask a nearby gold buyer before visiting</a> and <a href="/blogs/how-to-check-a-gold-purity-test-before-selling">what to record during the purity test</a>.</p>`],
      ["written-quote-check", "What to write down before you leave", `
        <p>Use one row per item with columns for tested grade, eligible grams, rate per gram and the line amount. Note any adjustments and the net payout below the rows. Also record the time the quote was issued and whether it is valid beyond the visit. See <a href="/blogs/how-long-is-old-gold-valuation-quote-valid">how to check when a gold quote expires</a> if you want time to decide.</p>
        <p>If two shops give different eligible weights for the same piece, ask each to name the component it left out. Compare the net amounts only once you know both offers cover the same items. The <a href="/blogs/sell-gold-payment-and-transaction-record">payment and receipt guide</a> lists what to keep if you accept one.</p>`],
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
      ["when-charms-have-stones", "What if the chain has several stone-set charms?", `
        <p>Tell the buyer which charms detach and which are permanently fitted. Ask whether the quote covers the chain alone or the chain and all attached parts. The <a href="/blogs/sell-gold-necklace-with-stones">stone-set necklace guide</a> explains what to confirm about the eligible weight.</p>`],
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
        <p>If you are comparing several buyers or have questions about a missing invoice, call the branch ahead and check what it can assess before you travel. The <a href="/branches#branch-map">branch locator</a> shows addresses and visit details.</p>`],
      ["what-online-start-means", "What an online enquiry can tell you", `
        <p>Use the <a href="/gold-rate-calculation">calculator</a> to estimate value if you know the weight and purity. An online form can help arrange a visit. A photo or weight estimate alone leaves questions about stones, fittings and mixed purity, so the team confirms the offer after examining the items in person.</p>`],
      ["confirm-the-same-details", "Ask the same questions in either setting", `
        <p>Before making a decision, ask which pieces were evaluated, how the weight and purity were established, and which rate was applied. If you decide to proceed, confirm the documents, payment method and transaction record first. Keep a copy of the valuation figures so you can compare an at-home and a branch quote on the same basis.</p>`],
      ["before-confirming-a-doorstep-visit", "What to confirm before a doorstep appointment", `
        <p>Ask the team to confirm the arrival window, how to identify the evaluator and whether the visit covers the type of gold you have. Decide which items you want assessed and tell the evaluator if any stones, pendants or other parts are to stay with you.</p>
        <p>Ask how the offer will be shared, what records are needed and how payment works if you decide to proceed. Use the <a href="/services/doorstep-valuation">doorstep valuation page</a> to enquire about your PIN code.</p>`],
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
