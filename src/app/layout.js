import "./globals.css";
import ContactAttribution from "./ContactAttribution";
import GoogleTagManager, { GoogleTagManagerNoScript } from "./GoogleTagManager";
import FloatingContactActions from "./FloatingContactActions";
import BusinessSchema from "./BusinessSchema";

export const metadata = {
  metadataBase: new URL("https://aryangoldbuyers.com"),
  verification: { other: { "wc-blog-verification": "86f4b8c480e19dbaed77a61e377877cd53d56996dffd3c50" } },
  title: "Aryan Gold Buyers",
  description: "Gold buying and valuation services from Aryan Gold Buyers.",
};


export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <head>
        <GoogleTagManager />
      </head>
      <body className="min-h-full flex flex-col">
        <GoogleTagManagerNoScript />
        <ContactAttribution />
        <BusinessSchema />
        {children}
        <FloatingContactActions />
      </body>
    </html>
  );
}
