import "./globals.css";
import ContactAttribution from "./ContactAttribution";
import GoogleTagManager, { GoogleTagManagerNoScript } from "./GoogleTagManager";
import FloatingContactActions from "./FloatingContactActions";
import BusinessSchema from "./BusinessSchema";

export const metadata = {
  metadataBase: new URL("https://aryangoldbuyers.com"),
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
