import "./globals.css";
import ContactAttribution from "./ContactAttribution";
import GoogleTagManager, { GoogleTagManagerNoScript } from "./GoogleTagManager";
import FloatingContactActions from "./FloatingContactActions";
import BusinessSchema from "./BusinessSchema";
import Script from "next/script";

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
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zy7ifydgwq");`}
        </Script>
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
