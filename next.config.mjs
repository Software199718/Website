/** @type {import('next').NextConfig} */
const nextConfig = {
 distDir: process.env.NEXT_DIST_DIR || ".next",
 // Keep metadata in the initial head for scanners that do not execute JavaScript.
 htmlLimitedBots: /.*/,
 images: {
  qualities: [65, 75],
  // Keep mobile, desktop and high-density choices without emitting near-duplicate widths.
  deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
  imageSizes: [32, 64, 128, 256, 384],
  localPatterns: [
   { pathname: "/**", search: "" },
  ],
 },
 async redirects() {
  return [
   { source: "/", has: [{ type: "host", value: "www.aryangoldbuyers.com" }], destination: "https://aryangoldbuyers.com/", permanent: true },
   { source: "/:path*", has: [{ type: "host", value: "www.aryangoldbuyers.com" }], destination: "https://aryangoldbuyers.com/:path*", permanent: true },
   { source: "/blogs/300-gram-gold-price-today-guide-303", destination: "/blogs/300-gram-gold-price-today", permanent: true },
   { source: "/blogs/rose-gold-resale-value", destination: "/blogs/what-is-rose-gold", permanent: true },
   { source: "/blogs/white-gold-resale-value", destination: "/blogs/white-gold-ring-valuation-guide", permanent: true },
   { source: "/blogs/22k-hallmark-vs-kdm-gold-difference", destination: "/blogs/kdm-gold-vs-hallmark", permanent: true },
   { source: "/blogs/dollar-rupee-gold-rate", destination: "/blogs/gold-rate-in-rupees-vs-an-international-dollar-quote", permanent: true },
   { source: "/blogs/gold-earrings-resale-value", destination: "/blogs/how-to-weigh-a-pair-of-earrings-for-resale", permanent: true },
   { source: "/blogs/gold-ear-tops-resale-value", destination: "/blogs/how-to-weigh-a-pair-of-earrings-for-resale", permanent: true },
   { source: "/blogs/gold-ear-tops-weight-todays-rate-resale-value", destination: "/blogs/how-to-weigh-a-pair-of-earrings-for-resale", permanent: true },
   { source: "/blogs/gold-airport-india-customs", destination: "/blogs/import-gold-to-india", permanent: true },
   { source: "/blogs/10-savaran-gold-rate-today", destination: "/blogs/gold-weight-conversion-chart", permanent: true },
   { source: "/blogs/gold-savaran-rate-today", destination: "/blogs/gold-weight-conversion-chart", permanent: true },
   { source: "/blogs/150-gram-gold-price-today-guide-305", destination: "/blogs/150-gram-gold-price-today", permanent: true },
   { source: "/blogs/how-to-sell-digital-gold-paytm-mmtc-pamp-tanishq-redemption-tax-process", destination: "/blogs/how-to-sell-digital-gold", permanent: true },
   { source: "/blogs/hallmarking-in-india", destination: "/blogs/gold-hallmark-verification-online", permanent: true },
   { source: "/blogs/75-gram-gold-price-today-guide-338", destination: "/blogs/75-gram-gold-price-today", permanent: true },
   { source: "/blogs/gold-bracelet-weight-resale", destination: "/blogs/gold-bracelet", permanent: true },
   { source: "/blogs/gold-jhumka-resale-value", destination: "/blogs/gold-jhumka", permanent: true },
   { source: "/blogs/gold-kolusu", destination: "/blogs/gold-anklet", permanent: true },
   { source: "/blogs/gold-vaddanam", destination: "/blogs/gold-waist-chain-resale-value", permanent: true },
   { source: "/blogs/gold-nath-resale-value", destination: "/blogs/selling-a-gold-nath-with-a-detachable-chain", permanent: true },
   { source: "/blogs/black-bead-gold-chain", destination: "/blogs/selling-a-gold-mangalsutra-with-black-beads", permanent: true },
   { source: "/blogs/gold-rate-per-gram-today", destination: "/blogs/gold-rate-today-india", permanent: true },
   { source: "/blogs/80-gram-gold-price-today-live-ibja-rate-exact-cash-value", destination: "/blogs/80-gram-gold-price-today", permanent: true },
   { source: "/blogs/gold-ring-with-diamond-resale-value", destination: "/blogs/how-a-stone-changes-a-rings-gold-weight", permanent: true },
   { source: "/blogs/gold-choker-necklace", destination: "/blogs/selling-a-gold-choker-with-a-thread-tie", permanent: true },
   { source: "/blogs/gold-mathapatti-resale-value", destination: "/blogs/selling-a-gold-maang-tikka", permanent: true },
   { source: "/blogs/gold-mangalsutra-pendant-resale-value", destination: "/blogs/gold-thali-chain-resale-value", permanent: true },
   { source: "/blogs/gold-long-mangalsutra-resale", destination: "/blogs/gold-thali-chain-resale-value", permanent: true },
   { source: "/blogs/gold-mangalsutra", destination: "/blogs/gold-thali-chain-resale-value", permanent: true },
   { source: "/blogs/sell-gold-without-receipt", destination: "/blogs/selling-a-gold-gift-when-you-dont-have-the-invoice", permanent: true },
   { source: "/blogs/gold-cuban-chain-resale", destination: "/blogs/sell-gold-chain-clasp-and-pendant-valuation", permanent: true },
   { source: "/blogs/london-gold-fix-india", destination: "/blogs/gold-fixing-benchmark-vs-jewellery-quote", permanent: true },
   { source: "/blogs/how-gold-prices-are-decided", destination: "/blogs/gold-fixing-benchmark-vs-jewellery-quote", permanent: true },
   { source: "/blogs/1-sovereign-gold-to-grams", destination: "/blogs/gold-weight-conversion-chart", permanent: true },
   { source: "/blogs/22-karat-gold", destination: "/blogs/22k-gold-selling-price-vs-exchange-credit", permanent: true },
   { source: "/blogs/24-karat-gold", destination: "/blogs/18k-vs-24k-gold-selling-rate", permanent: true },
   { source: "/blogs/3-pavan-gold-rate-today", destination: "/gold-rate-calculation", permanent: true },
   { source: "/blogs/documents-required-to-sell-gold", destination: "/documents", permanent: true },
   { source: "/blogs/gold-biscuit-selling-guide", destination: "/blogs/sell-gold-bars-biscuits-valuation-checklist", permanent: true },
   { source: "/blogs/gold-curb-chain-resale", destination: "/blogs/sell-gold-chain-clasp-and-pendant-valuation", permanent: true },
   { source: "/blogs/gold-sell-home-down-payment", destination: "/blogs/sell-gold-to-build-home-deposit", permanent: true },
   { source: "/blogs/in-branch-vs-online-gold-selling", destination: "/blogs/sell-gold-from-home-or-visit-branch", permanent: true },
   { source: "/blogs/services-sell-gold-for-cash", destination: "/services/sell-gold", permanent: true },
  ];
 },
 async headers() {
  const isDevelopment = process.env.NODE_ENV === "development";
  // Static Next.js pages and the existing tracking snippets require inline scripts.
  // Keep eval and development WebSocket connections out of production.
  const csp = [
   "default-src 'self'",
   `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://connect.facebook.net https://maps.googleapis.com https://maps.gstatic.com https://www.clarity.ms https://www.google.com https://*.clarity.ms`,
   "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
   "img-src 'self' data: blob: https://tile.openstreetmap.org https://maps.googleapis.com https://maps.gstatic.com https://*.googleusercontent.com https://www.googletagmanager.com https://*.google-analytics.com https://www.google.com https://www.google.co.in https://www.googleadservices.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://www.facebook.com https://*.clarity.ms https://pagead2.googlesyndication.com https://c.bing.com",
   "font-src 'self' https://fonts.gstatic.com",
   `connect-src 'self' https://maps.googleapis.com https://maps.gstatic.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.google.com https://www.google.co.in https://www.googleadservices.com https://*.doubleclick.net https://www.facebook.com https://*.clarity.ms https://analytics.google.com https://pagead2.googlesyndication.com https://c.bing.com${isDevelopment ? " ws://localhost:* ws://127.0.0.1:*" : ""}`,
   "frame-src 'self' https://maps.google.com https://www.google.com https://www.googletagmanager.com https://td.doubleclick.net",
   "object-src 'none'",
   "base-uri 'self'",
   "form-action 'self'",
   "frame-ancestors 'none'",
   ...(!isDevelopment ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
  return [{
   source: "/:path*",
   headers: [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Content-Security-Policy", value: csp },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    // Do not opt unrelated subdomains into HSTS or preload without checking their TLS setup.
    ...(!isDevelopment ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
   ],
  }, {
   source: "/branches",
   headers: [{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), payment=(), usb=(), browsing-topics=()" }],
  }];
 }
};
export default nextConfig;
