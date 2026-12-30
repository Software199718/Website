import { SITE_URL, jsonLd } from "@/lib/site-seo.mjs";
import Link from "next/link";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import styles from "./privacy.module.css";
export async function generateMetadata() {
  return getPageSeoMetadata("/privacy-policy", {title: "Privacy Policy | Aryan Gold Buyers", description: "Learn how Aryan Gold Buyers handles personal information for enquiries, gold valuations, purchases and customer support."});
}
export default function PrivacyPolicyPage() {
  return <section className={styles.page}>
    <div className={styles.inner}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@type": "WebPage", name: "Aryan Gold Buyers Privacy Policy", url: `${SITE_URL}/privacy-policy`, dateModified: "2026-12-25", publisher: { "@id": `${SITE_URL}#organization` } }) }} />
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Privacy Policy</span></nav>
      <header className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>ARYAN GOLD BUYERS · PRIVACY &amp; TRUST</span>
          <h1>Your privacy.<br /><em>Our responsibility.</em></h1>
          <p>A clear look at how we handle your information, from your first enquiry to your gold transaction.</p>
          <div className={styles.heroMeta}>Privacy Policy <span aria-hidden="true">/</span> Updated December 25, 2026</div>
        </div>
        <div className={styles.heroMark} aria-hidden="true">
          <svg viewBox="0 0 100 110" fill="none"><path d="M50 7 87 22v30c0 24-16 41-37 51C29 93 13 76 13 52V22L50 7Z" stroke="currentColor" strokeWidth="1.5"/><rect x="32" y="47" width="36" height="29" rx="5" stroke="currentColor" strokeWidth="2"/><path d="M40 47v-9a10 10 0 0 1 20 0v9M50 58v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          <span>CARE. CLARITY. CONFIDENCE.</span>
        </div>
      </header>
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <nav className={styles.contents} aria-label="Privacy policy sections">
            <p className={styles.navLabel}>ON THIS PAGE</p>
            <ol>{["Information we collect", "How we use information", "Cookies & analytics", "Information sharing", "Data security", "Data retention", "Your choices & requests", "Third-party links", "Children’s privacy", "Policy updates", "Contact us"].map((label, index) => <li key={label}><a href={`#policy-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span>{label}</a></li>)}</ol>
          </nav>
          <div className={styles.helpCard}><span className={styles.eyebrow}>HERE TO HELP</span><h2>Have a privacy question?</h2><p>Talk to our team about your information or this policy.</p><Link href="/contact-us">Contact our team <span aria-hidden="true">↗</span></Link></div>
        </aside>
      <article className={styles.policy}>
            <div className={styles.articleIntro}><span className={styles.eyebrow}>OUR PRIVACY POLICY</span><h2>Respect for your information.<br />At every step.</h2></div>

            <p>
                Aryan Gold Buyers (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is a gold buying company.
                This policy explains how we handle personal information when you visit
                <a href="https://aryangoldbuyers.com/"> aryangoldbuyers.com</a>, contact us, request a valuation,
                sell gold, or enquire about pledged gold release and doorstep valuation services.
            </p>

            <h2 id="policy-1" className={styles.sectionTitle}><span>01</span>Information We Collect</h2>
            <p>Depending on your enquiry or transaction, we may collect:</p>
            <ul>
                <li>Your name, phone number, email address, city, preferred branch, and enquiry details.</li>
                <li>Appointment preferences and an address when you request a doorstep valuation.</li>
                <li>Information about your gold or pledged gold, including valuation and lender details where relevant.</li>
                <li>Identity, address, and ownership documents needed to verify and complete a gold purchase.</li>
                <li>Transaction records, including weight, purity, agreed purchase value, and payment details needed for settlement.</li>
                <li>Technical information such as IP address, browser, device information, pages visited, and interactions with our website and advertisements.</li>
            </ul>
            <p>Provide identity or banking documents only through a channel confirmed by our team and when needed for verification or a transaction.</p>

            <h2 id="policy-2" className={styles.sectionTitle}><span>02</span>How We Use Your Information</h2>
            <ul>
                <li>Respond to enquiries and arrange callbacks, branch appointments, and doorstep valuations.</li>
                <li>Evaluate gold and assist with eligible pledged gold release requests.</li>
                <li>Verify identity and ownership, prevent fraud, and process gold purchases and payments.</li>
                <li>Provide transaction updates, receipts, and customer support.</li>
                <li>Maintain business records and meet applicable legal and accounting requirements.</li>
                <li>Understand website usage, measure advertising performance, and improve our services.</li>
                <li>Send promotional communications where you have agreed to receive them or where permitted. You can ask us to stop.</li>
            </ul>

            <h2 id="policy-3" className={styles.sectionTitle}><span>03</span>Cookies and Analytics</h2>
            <p>
                Our website uses cookies, tags, and similar technologies, including Google and Meta tools, to support
                website functionality, understand visits, and measure advertising and enquiries. These providers may
                process device identifiers and browsing activity under their own privacy policies. You can manage
                cookies in your browser and advertising preferences through the relevant provider. Disabling cookies
                may affect some website features.
            </p>
            <p>
                We also use Microsoft Clarity to understand how visitors use pages through heatmaps and session
                recordings. Clarity masks information entered in form fields by default. We also mark enquiry forms and
                internal admin pages for masking. Other visible page content may appear in recordings, so please do not
                enter identity or banking details into general enquiry fields.
            </p>

            <h2 id="policy-4" className={styles.sectionTitle}><span>04</span>Information Sharing</h2>
            <p>We may share information as needed with:</p>
            <ul>
                <li>Authorised team members and branches handling your enquiry, valuation, or transaction.</li>
                <li>Service providers supporting hosting, enquiry management, communications, analytics, and business operations.</li>
                <li>Banks, payment providers, and relevant lenders to complete an authorised payment or pledged gold release.</li>
                <li>Authorities or professional advisers where required by law, to respond to lawful requests, prevent fraud, or protect legal rights.</li>
            </ul>

            <h2 id="policy-5" className={styles.sectionTitle}><span>05</span>Data Security</h2>
            <p>
                We take reasonable technical and organisational measures to protect personal information from
                unauthorised access, loss, and misuse. No method of online transmission or storage can guarantee
                complete security.
            </p>

            <h2 id="policy-6" className={styles.sectionTitle}><span>06</span>Data Retention</h2>
            <p>
                We retain personal information for as long as needed to handle your enquiry, provide services,
                maintain transaction records, resolve disputes, and meet applicable legal and accounting requirements.
                Retention depends on the information and the purpose for which it was collected.
            </p>

            <h2 id="policy-7" className={styles.sectionTitle}><span>07</span>Your Choices and Requests</h2>
            <p>
                Contact us to request access to, correction of, or deletion of your personal information, withdraw
                consent where processing relies on it, or raise a privacy concern. Requests are subject to applicable
                law and record-keeping obligations. We may need to verify your identity before acting on a request.
                Withdrawing information needed for verification may prevent us from completing a service or transaction.
                You can also ask us to stop promotional calls or messages.
            </p>

            <h2 id="policy-8" className={styles.sectionTitle}><span>08</span>Third-Party Links</h2>
            <p>
                Our website may link to maps, social media, messaging platforms, and other third-party websites.
                Their collection and use of information is governed by their own privacy policies.
            </p>

            <h2 id="policy-9" className={styles.sectionTitle}><span>09</span>Children&apos;s Privacy</h2>
            <p>
                Our gold buying services are intended for adults. We do not knowingly collect personal information
                from children. If you believe a child has provided personal information, contact us so we can review
                and address it.
            </p>

            <h2 id="policy-10" className={styles.sectionTitle}><span>10</span>Changes to This Policy</h2>
            <p>
                We may update this policy to reflect changes in our services, information handling, or applicable
                requirements. The latest version will appear on this page with an updated revision date.
            </p>

            <h2 id="policy-11" className={styles.sectionTitle}><span>11</span>Contact Us</h2>
            <p>For privacy questions, requests about your personal information, or complaints, contact Aryan Gold Buyers. Our team will direct your request to the appropriate person.</p>
            <p>Website: <a href="https://aryangoldbuyers.com/">aryangoldbuyers.com</a></p>
            <p>Call Us: <a href="tel:+919117125555">9117 125 555</a></p>
            <p>You can also use our <Link href="/contact-us">contact page</Link> or visit your nearest branch.</p>
        </article>
      </div>
    </div>
  </section>;
}
