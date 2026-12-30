import ServiceChoice from "./ServiceChoice";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import { Montserrat } from "next/font/google";
import Brand from "@/app/Brand";
import GoogleLeadForm from "./GoogleLeadForm";
import styles from "./googleleads.module.css";
import Script from "next/script";

const bodyFont = Montserrat({ subsets: ["latin"], variable: "--font-google-lead-body", display: "swap" });

const defaultMetadata = {
  title: "Sell Gold or Release Pledged Gold | Aryan Gold Buyers",
  description: "Sell old gold or enquire about releasing pledged gold with Aryan Gold Buyers in Bengaluru, Chennai and Hosur. Request a free callback." ,
};

export async function generateMetadata() {
  return getPageSeoMetadata("/googleleads", defaultMetadata);
}

function BenefitIcon({ type }) {
  if (type === "shield") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 20 6v5.5c0 4.8-3.2 8.2-8 10-4.8-1.8-8-5.2-8-10V6l8-3.2Z"/><path d="m8.6 12 2.1 2.1 4.8-5"/></svg>;
  if (type === "cash") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.8" y="5.5" width="18.4" height="13" rx="2"/><path d="M7 9h.01M17 15h.01M12 9.2c1.7 0 3 1.2 3 2.8s-1.3 2.8-3 2.8-3-1.2-3-2.8 1.3-2.8 3-2.8Z"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15.5 8.5 11l3 3L20 5.5"/><path d="M14.5 5.5H20V11"/><path d="M4 20h16"/></svg>;
}

export default function GoogleLeadsPage({ chennai = false }) {
  return (
    <div className={`${styles.page} ${bodyFont.variable}`} data-palette="ivory">
      {/* Meta Pixel Code — Google leads page only. */}
      <Script id="googleleads-meta-pixel" strategy="afterInteractive">
        {`(() => {
let started = false;
let timer;
const start = () => {
if (started) return;
started = true;
clearTimeout(timer);
document.removeEventListener("pointerdown", start, true);
document.removeEventListener("keydown", start, true);
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1476722997210919');
fbq('init', '2194327534459621');
fbq('trackSingle', '1476722997210919', 'Lead');
fbq('trackSingle', '2194327534459621', 'Lead');
};
const schedule = () => {
if (started) return;
timer = window.setTimeout(() => {
if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 500 });
else start();
}, 1800);
};
document.addEventListener("pointerdown", start, { capture: true, passive: true });
document.addEventListener("keydown", start, { capture: true, passive: true });
if (document.readyState === "complete") schedule();
else window.addEventListener("load", schedule, { once: true });
})();`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=1476722997210919&ev=Lead&noscript=1"
          alt=""
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=2194327534459621&ev=Lead&noscript=1"
          alt=""
        />
      </noscript>
      <header className={styles.header}>
        <div className={`${styles.shell} ${styles.headerInner}`}>
          <Brand className={styles.brand} />
          <a className={styles.call} href="tel:+919117125555">
            <span className={styles.callIcon} aria-hidden="true">☎</span>
            <span><small>Talk to a gold specialist</small>+91 91171 25555</span>
          </a>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <GoogleLeadForm chennai={chennai} />
            <div className={styles.copy}>
              <p className={styles.location}>{chennai ? "T. Nagar, Chennai" : "Bengaluru · Chennai · Hosur"}</p>
              <h1 id="hero-title">Sell Gold.<br /><em>Release Pledged Gold.</em></h1>
              <p className={styles.lead}>{chennai ? "Get a clear gold valuation in Chennai, or speak to our T. Nagar team about releasing gold pledged with your lender." : "Your gold can help you move forward. Get a clear valuation for unused jewellery or speak to our team about releasing gold pledged with your lender."}</p>
              <ServiceChoice />
              <div className={styles.benefits}>
                {["Free enquiry", "Transparent assessment", "No obligation"].map(label => <span key={label}><i className={styles.check} aria-hidden="true">✓</i>{label}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.trust} aria-label="Aryan Gold Buyers benefits">
          <div className={`${styles.shell} ${styles.trustGrid}`}>
            {[
              ["shield", "Your jewellery stays intact", "Non-destructive purity assessment"],
              ["rate", "Understand the offer", "Weight, purity and rate explained"],
              ["cash", "Quick payment", "After verification and offer acceptance"],
            ].map(([icon, heading, detail]) => <div className={styles.trustItem} key={heading}>
              <span className={styles.trustIcon}><BenefitIcon type={icon} /></span>
              <div><strong>{heading}</strong><small>{detail}</small></div>
            </div>)}
          </div>
        </section>

        <section className={styles.steps} aria-labelledby="steps-title">
          <div className={styles.shell}>
            <h2 id="steps-title">A simpler way to get started.</h2>
            <p className={styles.stepsSub}>Choose the support you need. We will explain what happens next.</p>
            <ol className={styles.stepGrid}>
              <li><span>1</span><h3>Tell us what you need</h3><p>Choose your service and share your number. We’ll help you {chennai ? "plan your T. Nagar visit." : "find the right branch or confirm doorstep availability."}</p></li>
              <li><span>2</span><h3>Understand your options</h3><p>For a gold sale, we explain tested purity and weight. For pledged gold, we discuss your lender’s closure amount and release process.</p></li>
              <li><span>3</span><h3>Proceed when you’re ready</h3><p>Review the valuation or the terms of release assistance. Proceed after confirming the documents and conditions.</p></li>
            </ol>
          </div>
        </section>

        <section className={styles.bottom}>
          <div className={styles.shell}>
            <div><h2>Let’s talk about your gold.</h2><p>Speak with Aryan Gold Buyers today.</p></div>
            <a href="#lead-form">Request a free callback →</a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}><p>© 2026 Aryan Gold Buyers · <a href="/privacy-policy">Privacy policy</a></p></footer>
    </div>
  );
}
