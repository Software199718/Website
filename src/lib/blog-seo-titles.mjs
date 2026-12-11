const editorialTitles = new Map(Object.entries({
  "sell-gold-in-hyderabad": "How to Sell Gold in Hyderabad",
  "sell-gold-from-friend-relative-provenance": "Selling Gifted Gold: How to Show Where It Came From",
  "italian-gold-foreign-hallmarks": "Italian Gold Hallmarks: What They Mean for Sellers",
  "gold-rate-weekends-bank-holidays": "Gold Rates on Weekends and Bank Holidays in India",
  "jeweller-rate-vs-ibja": "Why Jeweller Gold Rates Differ From IBJA Rates",
  "dollar-rupee-gold-rate": "How the Dollar–Rupee Rate Affects Gold Prices",
  "sell-inherited-gold-deceased-parent": "Selling Inherited Gold: Documents and Process",
  "selling-gold-after-divorce": "Selling Gold After Divorce: Documents and Process",
  "joint-gold-ownership-selling": "Selling Jointly Owned Gold: Who Signs?",
  "selling-wedding-gift-gold": "Selling Wedding Gift Gold in India: Tax and Records",
  "how-to-check-ibja-gold-rate": "How to Check the IBJA Gold Rate Before Selling",
  "sell-gold-without-hallmark": "How to Sell Gold Without a Hallmark in India",
  "sell-gold-without-address-proof": "Selling Gold Without Address Proof: ID Options",
  "how-gold-weight-measured": "How Gold Weight Is Measured: Scales and Units",
  "gold-chain-weight-per-cm": "Gold Chain Weight per Centimetre and Resale Value",
  "is-gold-sale-anonymous-india": "Can You Sell Gold Anonymously in India?",
  "gold-price-per-ratti": "Gold Price per Ratti and Ratti-to-Gram Conversion",
  "how-to-get-best-price-for-gold-guide-564": "Seven Steps to Compare Offers When Selling Gold",
  "why-gold-rate-changes-twice-a-day": "Why IBJA Gold Rates Change Twice a Day",
  "does-gold-purity-change-during-repair": "Can Jewellery Repair Change Gold Purity?",
  "which-gold-coin-best-resale-value": "Gold Coin Resale: MMTC-PAMP, Banks and Foreign Coins",
  "how-much-gold-rate-changes-in-a-week": "How Much Can Gold Prices Change in a Week?",
  "why-india-uses-22k-gold": "Why 22K Gold Is Common in Indian Jewellery",
  "how-much-gold-indians-own": "How Much Gold Do Indian Households Own?",
  "mcx-gold-rate-vs-ibja-rate": "MCX vs IBJA Gold Rates: A Guide for Sellers",
  "gold-rate-india-during-covid-2020": "India’s Gold Price During COVID in 2020",
  "gold-smuggling-penalties-india": "Gold Smuggling in India: Rules and Penalties",
  "home-gold-testing-toothpaste-vinegar": "Can Toothpaste or Vinegar Test Gold at Home?",
  "how-gold-futures-work-india": "How MCX Gold Futures Work in India",
  "nri-usd-payment-gold-sale-india": "Can NRIs Receive US Dollars for Gold Sold in India?",
  "export-quality-gold-vs-domestic-india": "Export vs Domestic Gold: Does Purity Differ?",
  "what-determines-your-gold-value": "What Determines Gold Resale Value?",
  "meenakari-gold-jewellery-resale-enamel-weight-cash-value-guide": "Meenakari Gold Resale: Enamel and Gold Weight",
  "dhanteras-gold-selling-guide-rate-timing-how-to-get-maximum-value": "Selling Gold at Dhanteras: Rates and Timing",
  "white-gold-resale-guide": "White Gold Resale: Price and Purity",
  "huid-number-on-gold": "How to Verify a Gold HUID in the BIS Care App",
  "bridal-gold-jewellery-weight-by-design-todays-rate-resale-value-when-you-sell": "Bridal Gold Jewellery: Weight by Design and Resale",
  "gold-rate-this-week-live-weekly-trend-monthly-movement-best-time-to-sell": "Gold Rate This Week: Trends and Selling Timing",
  "gold-nose-pin-weight-designs-resale-value-at-todays-live-rate": "Gold Nose Pins: Weight, Designs and Resale Value",
  "how-to-sell-digital-gold-paytm-mmtc-pamp-tanishq-redemption-tax-process": "Selling Digital Gold: Redemption and Tax",
  "50-gram-gold-rate-today": "50 Grams of Gold: IBJA Rate and Selling Price",
  "sell-my-gold-step-by-step-process-to-get-the-best-cash-value-today": "How to Sell Your Gold: Testing, Offers and Payment",
  "100-gram-gold-rate-today": "Selling 100 Grams of Gold: Rates and Payment",
  "5-gram-gold-rate-today": "5 Grams of Gold: Selling Price and Cash Value",
  "2-gram-gold-rate-today-live-selling-price-exact-cash-value-for-tiny-pieces": "2 Grams of Gold: Resale Value for Small Pieces",
  "gold-buyers-near-me-how-to-find-a-trusted-iso-certified-buyer-in-your-area": "How to Find a Trustworthy Gold Buyer Near You",
  "gold-mangalsutra": "Gold Mangalsutra: Design, Weight and Resale Value",
  "gold-coin-price": "Gold Coin Prices and How to Sell Your Coins",
  "blogs-1-kg-gold-price-today-2": "Gold Earrings: Weight Guide and Resale Value",
  "blogs-1-kg-gold-price-today": "Selling 1 Kg of Gold: Rates and Payment",
  "how-much-gold-can-i-keep-at-home": "How Much Gold Can You Keep at Home in India?",
  "gold-loan-interest-vs-selling-gold": "Gold Loan vs Selling Gold: A Five-Year Comparison",
  "gold-price-drop-2026": "Why Gold Prices Fell in 2026 and What Comes Next",
  "how-to-check-gold-purity": "How to Check Gold Purity: XRF, Acid and Hallmarks",
  "kdm-vs-hallmark-gold": "KDM Gold: What It Means and How to Sell It",
  "tola-to-gram-converter": "Tola to Gram Converter for Gold",
  "sell-gold-for-cash": "Where to Sell Gold for Cash in India",
  "what-are-gold-bars": "Gold Bars: Types, Purity and Investment Value",
  "sovereign-gold-bond": "Sovereign Gold Bonds: Interest and Early Redemption",
  "bank-of-baroda-gold-loan-interest-rate": "Bank of Baroda Gold Loan Rates and Eligibility",
  "kyc-verification-when-selling-gold": "KYC Checks When Selling Gold in India",
  "gold-price-history-in-india": "Gold Price History in India: Rates and Long-Term Trends",
  "gst-on-gold-in-india": "GST on Gold Jewellery, Coins and Bars in India",
  "indian-overseas-bank-gold-loan-interest-rate": "Indian Overseas Bank Gold Loan Rates and Fees",
  "gold-loan-interest-rates": "Gold Loan Interest Rates in India in 2026",
  "the-value-of-vintage-gold": "How Vintage Gold Jewellery Holds Its Value",
  "difference-between-white-and-yellow-gold": "White Gold vs Yellow Gold: How They Differ",
  "20-carat-gold-purity-percentage": "20-Carat Gold Purity and How to Check It",
  "1-ratti-gold-in-grams": "How Many Grams Is 1 Ratti of Gold?",
  "how-to-identify-real-gold-at-home": "How to Identify Real Gold at Home",
  "difference-between-gold-karats": "Gold Karats Explained: 24K, 22K, 18K, 14K and 10K",
  "sell-gold-in-coimbatore-live-rate-trusted-buyers-instant-cash": "Where to Sell Gold in Coimbatore and Compare Offers",
  "gold-solitaire-ring": "Solitaire Ring Resale: Valuing the Gold Band and Stone",
  "gold-mukut-bengali-bridal-crown-weight-resale-value": "Bengali Gold Mukut: Crown Weights and Selling Value",
  "gold-pacheli": "Rajasthani Gold Pacheli: Bangle Weight and Resale",
  "gold-jadanagam": "Gold Jadanagam Hair Jewellery: Weights and Resale",
  "diwali-gold-selling-guide-rate-timing-should-you-sell-now": "Selling Gold Around Diwali: Rates and Timing",
  "akshaya-tritiya-gold-selling-guide-should-you-sell-or-hold": "Selling Gold on Akshaya Tritiya: What to Consider",
  "how-to-weigh-gold-at-home-before-selling-accurate-methods": "How to Measure Gold Weight at Home Before a Sale",
  "gold-ring-with-diamond": "Selling a Diamond Gold Ring: Stone and Gold Weight",
  "gold-bar-selling-guide-10g-50g-100g-1kg-prices-today": "Selling Gold Bars: Valuing 10g, 50g, 100g and 1kg",
  "gold-price-history": "Historical Gold Prices in India: 5 to 50 Year Charts",
  "gold-bracelet": "Gold Bracelet Resale: Weights by Bracelet Design",
  "gold-jewellery-vs-gold-coin": "Gold Jewellery vs Coins: Compare Resale Returns",
  "gold-bar-vs-gold-jewellery": "Gold Bars vs Jewellery: Costs and Investment Value",
  "why-bank-transfer-is-the-safest": "Receiving Gold Sale Payments by Bank Transfer",
  "where-to-sell-broken-gold": "How to Sell Broken Gold Jewellery and Compare Prices",
  "best-time-to-sell-gold-in-india": "When to Sell Gold in India: Monthly and Seasonal Trends",
  "what-is-18-karat-gold": "18K Gold: 750 Hallmark, Purity and Resale",
  "documents-required-to-sell-gold-in-india": "Gold Sale Documents in India: What to Bring",
  "benefits-of-buying-gold-jewellery-in-india": "Buying Gold Jewellery in India: 10 Benefits",
  "what-is-24-karat-gold": "24K Gold: Hallmark Codes, Purity and Resale",
  "reasons-to-invest-in-gold-bars-in-india": "Gold Bars in India: 10 Investment Considerations",
  "benefits-of-investing-in-gold": "Gold Investing: Benefits for Long-Term Portfolios",
  "what-is-22-karat-gold": "22K Gold: 916 Hallmark, Purity and Resale",
  "benefits-of-buying-gold-coins-in-india": "Buying Gold Coins in India: 10 Benefits",
  "gold-bars-vs-gold-coins": "Gold Bars vs Gold Coins: Costs, Sizes and Resale",
  "platinum-vs-gold-price": "Why Platinum and Gold Prices Differ in India",
  "digital-gold-vs-gold-etfs": "Digital Gold vs Gold ETFs: How They Compare",
  "what-is-750-gold": "What a 750 Hallmark Means on Gold Jewellery",
  "differences-between-yellow-gold-vs-rose-gold": "Yellow Gold vs Rose Gold: Colour, Care and Trade-offs",
  "best-month-to-buy-gold-in-india": "When to Buy Gold in India: Month-by-Month Guide",
  "best-day-to-buy-gold-jewellery-in-india": "Auspicious Days to Buy Gold Jewellery in India in 2026",
  "how-much-is-1-pavan-gold-in-grams": "Pavan to Grams: How Much Does One Pavan Weigh?",
  "how-much-is-1-ounce-of-gold-in-grams": "How to Convert a Troy Ounce of Gold to Grams",
  "what-is-20-carat-gold": "20K Gold: Hallmark, Purity and Resale Value",
  "top-10-gold-jewellery-brands-in-india": "10 Indian Jewellery Brands for Everyday Gold Pieces",
  "costly-gold-buying-mistakes": "10 Gold Buying Mistakes and How to Avoid Them",
  "gold-plated-and-solid-gold-jewellery": "Gold-Plated vs Solid Gold: How to Tell Them Apart",
  "gold-resale-value-today": "How to Check Gold Resale Value Before Selling",
  "how-to-buy-gold-biscuits-in-india": "Buying Gold Biscuits in India: What to Check",
  "things-to-know-before-selling-gold": "10 Checks to Make Before Selling Your Gold",
  "22k-or-24k-gold": "22K vs 24K Gold: Compare Purity and Resale",
  "how-many-grams-in-1-tulam-gold": "Tulam to Grams: Converting One Tulam of Gold",
  "how-many-grams-of-gold-are-sufficient-for-a-gold-chain": "How Much Should a Gold Chain Weigh?",
  "best-tips-to-get-the-highest-price-for-your-gold-in-india": "How to Compare Gold Buying Offers in India",
  "how-many-grams-is-a-gold-ring": "Typical Gold Ring Weights for Men and Women",
  "how-to-purchase-gold-on-emi": "Buying Gold on EMI: Costs and Resale Value",
  "how-to-calculate-gold-jewellery-price-in-india": "Gold Jewellery Price Calculation in India",
  "sell-gold-with-aadhaar": "Using Aadhaar to Sell Gold: ID Checks and Payment",
  "sell-old-gold-jewellery-without-getting-cheated": "How to Avoid Common Pitfalls When Selling Old Gold"
}));

const titleTarget = 60;
const brandSuffix = / \| Aryan Gold Buyers$/;
const phrases = [
  [/Live IBJA Rate & (?:Exact|Bulk) Cash Value$/i, "IBJA Rate & Resale Value"],
  [/Live Selling Price & Exact Cash Value Guide$/i, "Selling Price & Resale Value"],
  [/Weight(?: by Design|, Designs)?, Today[’']s (?:Live )?Rate & Resale(?: Value)?$/i, "Weight, Rate & Resale"],
  [/Processing Fee, Documents(?: Required)?, Eligibility, How to Apply$/i, "Fees & Eligibility"],
  [/(?:Complete Conversion Guide|Full Value Revealed)$/i, "Conversion Guide"],
];

function compactTitle(title) {
  return phrases.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), title);
}

function shortenTitle(title) {
  const unbranded = title.replace(brandSuffix, "");
  if (unbranded.length <= titleTarget) return unbranded;
  const compact = compactTitle(unbranded);
  return compact.length <= titleTarget ? compact : unbranded;
}

export function shortenedBlogTitles(posts) {
  const normalize = title => title.trim().toLowerCase();
  const existing = new Set(posts.map(post => normalize(post.metaTitle)));
  const candidates = posts.flatMap(post => {
    const editorial = editorialTitles.get(post.slug);
    const original = post.metaTitle;
    const needsDistinctTitle = original === post.title;
    if (!editorial && !needsDistinctTitle && original.length <= titleTarget) return [];
    let candidate = editorial ?? shortenTitle(original);
    if (candidate === post.title) {
      const compact = compactTitle(candidate);
      const branded = `${candidate} | Aryan Gold Buyers`;
      if (compact !== candidate && compact.length <= titleTarget) candidate = compact;
      else if (branded.length <= 65) candidate = branded;
    }
    return candidate !== original && !existing.has(normalize(candidate))
      ? [[post.slug, candidate]]
      : [];
  });
  const counts = new Map();
  for (const [, title] of candidates) {
    const key = normalize(title);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return new Map(candidates.filter(([, title]) => counts.get(normalize(title)) === 1));
}
