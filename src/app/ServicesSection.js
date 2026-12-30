"use client";
import Image from "next/image";
import HomeResponsiveImage from "./HomeResponsiveImage";
import sellGoldSmall from "../../public/home-mobile/sell-gold-360.webp";
import sellGoldLarge from "../../public/home-mobile/sell-gold-520.webp";
import sellGold from "../../public/service-sell-gold.webp";
import pledgedGold from "../../public/service-pledged-gold.webp";
import doorstep from "../../public/valuation-weight.webp";
export default function ServicesSection({ standalone = false, onDoorstep }) {
 const CardHeading = standalone ? "h2" : "h3";
 const Heading = standalone ? "h1" : "h2";
 return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="container services-shell">
        <div className="services-heading reveal">
          <span className="kicker">What can we help you with?</span>
          <Heading id="services-title">Our Services</Heading>
        </div>
        <div className="services-layout">
          <article className="service-offer service-sell reveal">
            <div className="offer-image"><HomeResponsiveImage mobileImages={[sellGoldSmall, sellGoldLarge]} src={sellGold} quality={65} alt="Ornate gold necklace and earrings on emerald velvet" fill sizes="(max-width: 700px) calc(100vw - 42px), (max-width: 1200px) calc(35vw - 15px), calc(12.67vw - 11px)" /></div>
            <div className="offer-content">
              <span className="offer-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="24" cy="24" r="17"/><path d="M17 15h15M17 21h15M19 15c10 0 10 10 0 10l12 10"/></svg></span>
              <CardHeading>Sell Gold</CardHeading>
              <p>Sell your old, unused or unwanted gold with a clear and transparent evaluation process.</p>
              <a className="offer-button" href="/services/sell-gold">Get Gold Valuation <span aria-hidden="true">→</span></a>
            </div>
          </article>
          <article className="service-offer service-pledged reveal delay-1">
            <div className="offer-image"><Image src={pledgedGold} alt="Gold necklace on a jewelry case beside a loan document" fill sizes="(max-width: 700px) calc(100vw - 42px), (max-width: 1200px) calc(35vw - 15px), calc(12.67vw - 11px)" /></div>
            <div className="offer-content">
              <span className="offer-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 17 24 6l19 11H5ZM8 39h32M11 20v16m8-16v16m10-16v16m8-16v16M5 43h38"/></svg></span>
              <CardHeading>Release Pledged Gold</CardHeading>
              <p>Gold pledged with a bank or NBFC? We can assist you in releasing eligible pledged gold and help you understand the settlement.</p>
              <a className="offer-button" href="/services/release-pledged-gold">Get Pledged Gold Assistance <span aria-hidden="true">→</span></a>
            </div>
          </article>
          <article className="service-offer service-doorstep reveal delay-2">
            <div className="offer-image"><Image src={doorstep} alt="Gold jewellery on a digital weighing scale" fill sizes="(max-width: 700px) calc(100vw - 42px), (max-width: 1200px) calc(35vw - 15px), calc(12.67vw - 11px)" /></div>
            <div className="offer-content">
              <span className="offer-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 22 24 6l19 16M10 19v23h28V19M19 42V28h10v14"/><path d="M31 9V5h7v10"/></svg></span>
              <CardHeading>Doorstep Valuation</CardHeading>
              <p>Request a gold valuation from the comfort of your home. Our team will confirm availability in your area and arrange a convenient visit.</p>
              <a className="offer-button" href={onDoorstep ? "#booking" : "/services/doorstep-valuation"} onClick={onDoorstep}>Book Doorstep Valuation <span aria-hidden="true">→</span></a>
            </div>
          </article>
        </div>
      </div>
    </section>
 );
}
