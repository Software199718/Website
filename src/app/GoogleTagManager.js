import Script from "next/script";

export default function GoogleTagManager() {
  return (
    <Script id="google-tag-manager" src="/gtm-bootstrap.js" strategy="afterInteractive" />
  );
}

export function GoogleTagManagerNoScript() {
  return (
    <noscript>
      <iframe
        src="https://www.googletagmanager.com/ns.html?id=GTM-KX4TX9RJ"
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
