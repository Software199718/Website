"use client";
import { publishedRateStatus } from "@/lib/rate-freshness.mjs";


import { getContactAttribution } from "@/lib/contact-attribution.mjs";

import FormToast from "./FormToast";
import SubmitLabel from "./SubmitLabel";
import { submitContactRequest } from "@/lib/submit-contact.mjs";

import ServicesSection from "./ServicesSection";
import GoldRateSection from "./GoldRateSection";
import SiteHeader from "./SiteHeader";
import BranchLocations from "./BranchLocations";
import FaqSection from "./FaqSection";
import GoldCalculator from "./GoldCalculator";
import Image from "next/image";
import Link from "next/link";
import goldJewellery from "../../public/buy-gold-jewellery.webp";
import guptaGoldCoin from "../../public/gupta-gold-coin.webp";
import branchVisitPhoto from "../../public/old-gold-consultation.webp";
import doorstepPhoto from "../../public/old-gold-assessment.webp";
import oldGold from "../../public/buy-old-gold.webp";
import brokenGold from "../../public/buy-broken-gold.webp";
import goldCoins from "../../public/buy-gold-coins.webp";
import goldBars from "../../public/buy-gold-bars.webp";
import silverArticles from "../../public/buy-silver-articles.webp";
import GoldHeroBanner, { HeroBenefitIcon } from "./GoldHeroBanner";
import { useCallback, useEffect, useRef, useState } from "react";

const FALLBACK_RATES = {24: 14250, 22: 13062, 18: 10688};
const BUY_ITEMS = [
  {title: "Gold Jewellery", description: "Chains, rings, bangles and more", image: goldJewellery, alt: "Traditional gold jewellery on emerald velvet"},
  {title: "Old Gold", description: "Unused and outdated jewellery", image: oldGold, alt: "Collection of old gold chains and rings"},
  {title: "Broken Gold", description: "Damaged and broken articles", image: brokenGold, alt: "Broken gold rings and jewellery pieces"},
  {title: "Gold Coins", description: "All eligible gold coins", image: goldCoins, alt: "Stack of gold coins"},
  {title: "Gold Bars / Biscuits", description: "Investment gold, subject to verification", image: goldBars, alt: "Stack of gold bars"},
  {title: "Silver Articles", description: "Silver jewellery, coins and more", image: silverArticles, alt: "Silver vessels and jewellery"},
];
const GOLD_SALE_STORIES = [
  { label: "Business", title: "A sewing machine for a growing tailoring business", slug: "sell-gold-to-fund-business-equipment", alt: "A tailor’s workshop with spools of thread" },
  { label: "Medical expenses", title: "A contribution toward a family hospital bill", slug: "sell-gold-to-cover-part-of-medical-expenses", alt: "Stethoscope and notebook on a desk" },
  { label: "Education", title: "Part of an admission fee paid from a gold sale", slug: "sell-gold-for-education-fees", alt: "Calculator and notebook on a study desk" },
  { label: "Dream home", title: "Adding to savings for a home deposit", slug: "sell-gold-to-build-home-deposit", alt: "A miniature house and keys on a table" },
];

const VALUATION_FACTORS = [
  {title: "Weight", description: "See the weight of the old gold you bring to sell.", icon: "scale"},
  {title: "Purity", description: "Understand the purity measured during your gold assessment.", icon: "gem"},
  {title: "Current Gold Rate", description: "Understand the rate used to value your old gold.", icon: "chart"},
  {title: "Your Gold Offer", description: "Review the valuation and any deductions before you sell.", icon: "rupee"},
];

function ValuationIcon({type}) {
  const paths = {
    scale: <><path d="M24 5v35M11 12h26M13 12 5 29h16l-8-17ZM35 12l-8 17h16l-8-17ZM14 42h20"/></>,
    gem: <><path d="M5 18 14 7h20l9 11-19 24L5 18Z"/><path d="M5 18h38M14 7l6 11 4 24 4-24 6-11"/></>,
    chart: <><path d="M5 42h38M9 37V26h8v11M20 37V19h8v18M31 37V12h8v25M8 21l12-8 8 4L41 5M35 5h6v6"/></>,
    report: <><path d="M12 5h18l7 7v31H12V5Z"/><path d="M30 5v8h7M18 21h13M18 27h13M18 33h10"/></>,
    rupee: <><path d="M11 13h26M11 20h26M15 13c15 0 15 13 0 13l17 17"/></>,
  };
  return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}

export default function GoldHomepage({
  initialBranches = [], initialPublication, experience, payment, story, footer,
}) {
  const root = useRef(null);
  const scrollProgress = useRef(null);
  const pending = useRef(null);
  const submitLock = useRef({booking: false, contact: false, banner: false});
  const [rates, setRates] = useState(initialPublication?.rates ?? FALLBACK_RATES);
  const [serviceMode, setServiceMode] = useState("Branch Visit");
  const [bannerMode, setBannerMode] = useState("Sell Gold");
  const bookingIsDoorstep = serviceMode === "Doorstep Service";
  const bannerIsDoorstep = bannerMode === "Doorstep Service";
  const [messages, setMessages] = useState({booking: "", contact: "", banner: ""});
  const [submitting, setSubmitting] = useState({booking: false, contact: false, banner: false});
  const [toast, setToast] = useState(null);
  const closeToast = useCallback(() => setToast(null), []);
  const [loading, setLoading] = useState(false);
  const [live, setLive] = useState(initialPublication?.status.fresh ?? false);
  const [rateStatus, setRateStatus] = useState(initialPublication?.status.label ?? "Loading published gold rates…");

  const fetchRates = useCallback(async () => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    const timeout = setTimeout(() => controller.abort(), 10000);
    setLoading(true);
    setRateStatus("Loading published gold rates…");
    try {
      const response = await fetch("/api/rates", {cache: "no-store", signal: controller.signal});
      if (!response.ok) throw new Error("Rate feed unavailable");
      const data = await response.json();
      if (!Number(data.rates?.[24]) || !Number(data.rates?.[22]) || !Number(data.rates?.[18])) {
        throw new Error("Invalid rates");
      }
      setRates(data.rates);
      const status = publishedRateStatus(data.updatedAt);
      setLive(status.fresh);
      setRateStatus(status.label);
    } catch {
      if (pending.current !== controller) return;
      setRates(FALLBACK_RATES);
      setLive(false);
      setRateStatus("Published rates unavailable • showing demo fallback rates");
    } finally {
      clearTimeout(timeout);
      if (pending.current === controller) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = initialPublication ? undefined : setTimeout(fetchRates, 0);
    const interval = setInterval(fetchRates, 60000);
    const container = root.current;
    container.dataset.motion = "ready";
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.08});
    container.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
      observer.disconnect();
      delete container.dataset.motion;
      const controller = pending.current;
      pending.current = null;
      controller?.abort();
    };
  }, [fetchRates, initialPublication]);

  useEffect(() => {
    const container = root.current;
    let frame;
    let distance = 0;
    const update = () => {
      frame = undefined;
      const scrollY = window.scrollY;
      const progress = distance > 0 ? Math.min(Math.max(scrollY / distance, 0), 1) : 0;
      scrollProgress.current.style.transform = `scaleX(${progress})`;
      const scrolled = scrollY > 40 ? "true" : "false";
      if (container.dataset.scrolled !== scrolled) container.dataset.scrolled = scrolled;
    };
    const schedule = () => {
      if (frame === undefined) frame = requestAnimationFrame(update);
    };
    const measure = () => {
      distance = document.documentElement.scrollHeight - window.innerHeight;
      schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, []);


  function keepNameCharacters(event) {
    event.currentTarget.value = event.currentTarget.value.replace(/[^\p{L}\s]/gu, "");
  }

  function keepTenDigits(event) {
    event.currentTarget.value = event.currentTarget.value.replace(/\D/g, "").slice(0, 10);
  }

  async function submitContact(event, kind) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || submitLock.current[kind]) return;

    submitLock.current[kind] = true;

    const fields = Object.fromEntries(new FormData(form));
    const appointment = kind === "booking";
    const banner = kind === "banner";
    const requestMode = appointment ? serviceMode : banner && bannerIsDoorstep ? "Doorstep Service" : undefined;
    const payload = {
      ...getContactAttribution(),
      name: fields.name,
      mobile: fields.mobile,
      area: fields.area || "",
      weight: appointment || banner ? fields.weight : "",
      services: requestMode ?? fields.services,
      businessType: requestMode ?? (banner ? "Banner Form" : "Quick Contact"),
    };

    setMessages((previous) => ({...previous, [kind]: ""}));
    setSubmitting((previous) => ({...previous, [kind]: true}));
    try {
      const data = await submitContactRequest(payload);

      setMessages((previous) => ({...previous, [kind]: data.message}));
      setToast({ message: data.message, error: false });
      form.reset();
      if (appointment) setServiceMode("Branch Visit");
      if (banner) setBannerMode("Sell Gold");
    } catch (error) {
      setToast({ message: error.message || "Unable to submit your request. Please try again.", error: true });
      setMessages((previous) => ({...previous, [kind]: error.message || "Unable to submit your request. Please try again."}));
    } finally {
      submitLock.current[kind] = false;
      setSubmitting((previous) => ({...previous, [kind]: false}));
    }
  }

  return (
    <div className="aryan-home ivory-home" data-theme="light" ref={root}>
  <SiteHeader progressRef={scrollProgress} />

  <main>
    <GoldHeroBanner valuationHref="#banner-form" branchesHref="/branches#branch-map">
        <form className="banner-form" id="banner-form" aria-labelledby="banner-form-title" aria-busy={submitting.banner} onSubmit={(event) => submitContact(event, "banner")} data-clarity-mask="true">
          <span className="banner-form-kicker">FREE GOLD VALUATION</span>
          <h2 id="banner-form-title">Know your gold’s worth.</h2>
          <fieldset className="banner-visit-choice">
            <legend>Valuation type</legend>
            <label><input type="radio" name="bannerMode" value="Sell Gold" checked={!bannerIsDoorstep} onChange={() => setBannerMode("Sell Gold")} /><span>Sell Gold</span></label>
            <label><input type="radio" name="bannerMode" value="Doorstep Service" checked={bannerIsDoorstep} onChange={() => setBannerMode("Doorstep Service")} /><span>Doorstep Valuation</span></label>
          </fieldset>
          <p className="banner-form-intro">{bannerIsDoorstep ? "Share your area so we can confirm home visit availability." : "Share your details and we’ll call you back."}</p>
          <label className="banner-field" htmlFor="banner-name">
            <span>Name</span>
            <input id="banner-name" name="name" autoComplete="name" placeholder="Your full name" minLength={2} maxLength={255} onInput={keepNameCharacters} required />
          </label>
          <label className="banner-field" htmlFor="banner-phone">
            <span>Phone number</span>
            <input id="banner-phone" name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" pattern="[0-9]{10}" maxLength={10} title="Enter a 10-digit mobile number" onInput={keepTenDigits} required />
          </label>
          <label className="banner-field" htmlFor="banner-area"><span>Area</span><input id="banner-area" name="area" autoComplete="address-level3" placeholder="Your area" maxLength={160} required /></label>
          <label className="banner-field" htmlFor="banner-weight">
            <span>Gold weight <small>{bannerIsDoorstep ? "(grams, optional)" : "(grams)"}</small></span>
            <input id="banner-weight" name="weight" type="number" inputMode="decimal" placeholder="Approx. weight in grams" min="0.01" max="100000" step="0.01" required={!bannerIsDoorstep} />
          </label>
          <label className="banner-consent" htmlFor="banner-consent">
            <input id="banner-consent" name="consent" type="checkbox" defaultChecked required />
            <span>I authorise Aryan Gold to contact me.</span>
          </label>
          <button className="banner-submit" type="submit" disabled={submitting.banner}><SubmitLabel loading={submitting.banner}>{bannerIsDoorstep ? "Request Doorstep Valuation" : "Get Free Valuation"}</SubmitLabel><span aria-hidden="true">→</span></button>
          <p className="banner-form-note">Free valuation. No obligation to sell.</p>
          <p className="banner-form-message" role="status" aria-live="polite">{messages.banner}</p>
        </form>
    </GoldHeroBanner>

    <GoldRateSection rates={rates} live={live} rateStatus={rateStatus} loading={loading} fetchRates={fetchRates} />

    <GoldCalculator rates={rates} live={live} />

    <ServicesSection onDoorstep={() => setServiceMode("Doorstep Service")} />

    {experience}


    <section className="section why-section" id="why-aryan" aria-labelledby="why-aryan-title">
      <div className="container why-shell">
        <div className="why-layout">
          <div className="why-intro reveal">
            <span className="kicker">Why choose Aryan Gold Buyers?</span>
            <h2 id="why-aryan-title">A Better Way<br />to Sell Your <span>Gold.</span></h2>
            <p>At Aryan Gold Buyers, we combine advanced technology, transparent evaluation and professional service to give you a clear and confident experience.</p>
          </div>
          <div className="why-features">
            <article className="why-feature reveal"><span className="why-feature-icon tone-teal"><HeroBenefitIcon type="diamond" /></span><h3>Non-Destructive<br />Testing</h3><p>Advanced technology designed to evaluate gold without scratching or cutting.</p></article>
            <article className="why-feature reveal delay-1"><span className="why-feature-icon tone-red"><HeroBenefitIcon type="shield" /></span><h3>Transparent<br />Evaluation</h3><p>See and understand how your gold is evaluated.</p></article>
            <article className="why-feature reveal delay-2"><span className="why-feature-icon tone-teal"><HeroBenefitIcon type="chart" /></span><h3>Competitive<br />Gold Rate</h3><p>Highly competitive buying prices based on verified purity and weight.</p></article>
            <article className="why-feature reveal"><span className="why-feature-icon tone-red"><HeroBenefitIcon type="payment" /></span><h3>Quick<br />Payment</h3><p>Fast settlement after verification and completion of formalities.</p></article>
            <article className="why-feature reveal delay-1"><span className="why-feature-icon tone-teal"><HeroBenefitIcon type="support" /></span><h3>Dedicated<br />Support</h3><p>Our customer team is here to answer your questions and guide you at every step.</p></article>
          </div>
        </div>
      </div>
    </section>

    <section className="section buy-section" id="what-we-buy" aria-labelledby="buy-title">
      <div className="container buy-shell">
        <div className="buy-intro reveal">
          <span className="kicker">What we buy</span>
          <h2 id="buy-title">We Buy More Than<br /><span>Just Gold Jewellery.</span></h2>
          <p>Bring your eligible gold and silver items for a transparent evaluation at Aryan Gold Buyers.</p>
        </div>
        <div className="buy-grid">
          {BUY_ITEMS.map((item, index) => (
            <article className="buy-card reveal" key={item.title} style={{transitionDelay: `${Math.min(index, 3) * 70}ms`}}>
              <div className="buy-card-image"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 650px) calc(50vw - 26px), (max-width: 1200px) calc(33.33vw - 25px), calc(16.67vw - 17px)" /></div>
              <div className="buy-card-copy"><h3>{item.title}</h3><span aria-hidden="true" /><p>{item.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section gold-history" id="gold-selling-history" aria-labelledby="gold-history-title">
      <div className="container gold-history-grid">
        <div className="gold-history-copy">
          <h2 id="gold-history-title">Gold in India and its value today</h2>
          <p>Gold has been part of Indian trade and family life for centuries. The <a href="https://rbi.org.in/Scripts/mc_ancient.aspx">RBI Monetary Museum</a> records Gupta gold coins with images of rulers and deities. Gold jewellery continues to mark <a href="https://www.gold.org/goldhub/research/jewellery-demand-and-trade-india-gold-market-series">weddings and festivals</a>, and families may pass pieces down as heirlooms.</p>
          <h3>What determines the value when you sell?</h3>
          <p>For a metal-value estimate, multiply the eligible gold weight by the per-gram rate for the tested purity. If 10 grams of an ornament includes stones and the evaluator measures 8 grams of eligible 22K gold, use 8 grams and the 22K rate. Ask what weight was used and how the final offer was calculated.</p>
          <p>If a coin or heirloom may have collector value, consider a specialist appraisal before accepting an offer based on its gold content.</p>
          <ul className="gold-history-links">
            <li><a href="/gold-rate">Check published gold rates →</a></li>
            <li><a href="/gold-rate-calculation">Estimate your gold’s value →</a></li>
            <li><a href="#gold-selling-stories">See gold-selling examples →</a></li>
          </ul>
        </div>
        <figure className="gold-history-figure">
          <Image
            src={guptaGoldCoin}
            alt="Front and back of a Gupta gold coin from the reign of Chandragupta II"
            sizes="(max-width: 800px) calc(100vw - 48px), (max-width: 1350px) 44vw, 590px"
            quality={75}
          />
          <figcaption>Gold coin of Chandragupta II, c. 400 CE. <a href="https://www.clevelandart.org/art/1977.62">The Cleveland Museum of Art</a>, Cornelia Blakemore Warner Fund.</figcaption>
        </figure>
      </div>
    </section>

    <section className="valuation-section" id="transparent-valuation" aria-labelledby="valuation-title">
      <div className="valuation-overview">
        <div className="container valuation-overview-inner">
          <div className="valuation-heading reveal">
            <span className="valuation-kicker">Transparent Gold Pricing</span>
            <h2 id="valuation-title">Know What Your<br /><span>Old Gold</span><br />Is Worth.</h2>
            <p>Understand your old gold’s weight, tested purity and applicable rate. Review the offer and any deductions before deciding to sell.</p>
          </div>
          <div className="valuation-factors reveal delay-1">
            {VALUATION_FACTORS.map((factor) => (
              <div className="valuation-factor" key={factor.title}>
                <span className="valuation-factor-icon"><ValuationIcon type={factor.icon} /></span>
                <div><h3>{factor.title}</h3><p>{factor.description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="section gold-sale-stories" id="gold-selling-stories" aria-labelledby="gold-stories-title">
      <div className="container">
        <h2 id="gold-stories-title">What could a gold sale help pay for?</h2>
        <p className="gold-stories-intro">Four illustrative stories show how selling selected pieces could contribute toward an expense or savings goal.</p>
        <ul className="gold-stories-grid">
          {GOLD_SALE_STORIES.map(({ label, title, slug, alt }) => (
            <li key={slug}>
              <a className="gold-story-card" href={`/blogs/${slug}`}>
                <div className="gold-story-photo">
                  <Image src={`/journal-pexels/${slug}.webp`} alt={alt} fill sizes="(max-width: 540px) calc(100vw - 48px), (max-width: 1024px) 44vw, 23vw" quality={65} />
                </div>
                <div className="gold-story-copy">
                  <span>{label}</span>
                  <h3>{title}</h3>
                  <span className="gold-story-action" aria-hidden="true">Read the story →</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {payment}
    <BranchLocations initialBranches={initialBranches} />
    <section className="section" aria-labelledby="nearby-valuation-title">
      <div className="container">
        <h2 id="nearby-valuation-title">Finding a gold buyer near you</h2>
        <p>Explore <a href="/sell-gold-bengaluru">gold buyers in Bengaluru</a>, <a href="/sell-gold-chennai">gold buyers in Chennai</a> or <a href="/sell-gold-hosur">gold buyers in Hosur</a>. Start with your neighbourhood or PIN code in the <a href="/branches#branch-map">Aryan Gold Buyers branch locator</a>. Open the branch page to check its address and opening hours. This is especially helpful if you are comparing locations in Bengaluru, Chennai or Hosur. If travelling is difficult, <a href="/services/doorstep-valuation">request a doorstep valuation</a> and wait for the team to confirm coverage for your PIN code and the appointment time.</p>
        <h3>Choose the closest location for the service you need</h3>
        <p>If you are searching for a gold buyer in north-west Bengaluru, check the Jalahalli head office and T. Dasarahalli addresses. Customers in central or south Bengaluru can compare the Malleswaram, Jayanagar and Bommanahalli listings. For a trip from west Bengaluru, open the Vijayanagar or Kengeri branch listing and check the route. The Chennai and Hosur city pages show their local branch details. If you need help choosing an appointment, call our team with your neighbourhood and the type of gold you want assessed. You can ask about valuables in your possession, a pledge held by a lender or an at-home valuation enquiry.</p>
        <h3>What to compare when you get more than one quote</h3>
        <p>Bring the same items to each valuation and write down the weight used, the tested purity and the rate applied. If a chain has a detachable pendant, ask whether the pieces were tested separately. If a ring contains a stone, ask how its weight was accounted for. Two quotes can start from a similar gram rate and produce different amounts because the buyers used different weights or purity readings.</p>
        <h3>How to compare a gold value estimate with your actual offer</h3>
        <p>Suppose you know that one chain weighs around 8 grams and you also have a ring that includes a stone. Enter the chain separately in the gold calculator if you know its likely purity. Keep the ring’s gross weight separate, because the gold weight used for its valuation may differ. When you visit a branch, ask which measured grade and eligible gold weight were used for each piece. If you want to sell only the chain, request the corresponding figure rather than using the combined estimate for both items.</p>
        <p>Check the date on a gold rate before comparing quotes at different branches or on different days. If you need more information, ask the evaluator to explain the amount payable for each item and review the details before making a decision. Our journal includes <Link href="/blogs/compare-old-gold-buyers-with-itemised-quotes">a guide to comparing buyers</Link> and a <Link href="/blogs/gold-weight-conversion-chart">weight conversion chart</Link> for customers who have older records written in pavan, grams or tola.</p>
        <h3>Check the documents before you travel</h3>
        <p>Use the <a href="/documents">gold-selling document checklist</a> and call the branch if your purchase bill is missing or you are unsure what proof to bring. If the jewellery is with a lender, ask the lender what it takes to collect it and contact our team about <a href="/services/release-pledged-gold">pledged-gold assistance</a>. If you already have the gold, check the <a href="/gold-rate">published gold rate</a> and use the calculator to prepare an estimate for your visit.</p>
        <p>Before accepting an offer, confirm the amount you will receive, the payment method and when payment is expected. If you bring several items and want to sell only some of them, ask for each item’s valuation separately so you can decide which pieces to keep.</p>
      </div>
    </section>

    {story}
    <FaqSection />

    <section className="booking-section booking-refresh" id="booking">
      <div className="container booking-grid">
        <div className="booking-copy reveal">
          <div className={`booking-photo${bookingIsDoorstep ? " booking-photo-doorstep" : ""}`}>
            <Image
              src={bookingIsDoorstep ? doorstepPhoto : branchVisitPhoto}
              alt={bookingIsDoorstep ? "An evaluator weighing gold jewellery on a portable scale" : "A customer discussing gold jewellery with an evaluator"}
              sizes="(max-width: 700px) min(calc(100vw - 24px), 620px), (max-width: 960px) calc(100vw - 44px), min(54vw, 820px)"
              quality={65}
              fill
            />
          </div>
          <div className="booking-copy-content">
            <span className="kicker light">FREE GOLD VALUATION</span>
            <h2>{bookingIsDoorstep ? "Gold valuation at your doorstep" : "Visit an Aryan Gold Buyers branch"}</h2>
            <p>{bookingIsDoorstep ? "Tell us your area and we’ll confirm whether a home visit is available. Review the weight, purity and offer before deciding whether to sell." : "Bring your jewellery for a valuation. Our team will explain the tested purity, weight and offer before you decide."}</p>
            {bookingIsDoorstep ? <a href="/services/doorstep-valuation">How doorstep valuation works →</a> : <a href="/branches#branch-map">Find a branch near you →</a>}
          </div>
        </div>

        <form className="form-card reveal delay-1" id="booking-form" aria-busy={submitting.booking} onSubmit={(event) => submitContact(event, "booking")} data-clarity-mask="true">
          <div className="booking-form-intro">
            <div>
              <span className="booking-form-kicker">YOUR APPOINTMENT</span>
              <h3>Let&apos;s plan your visit.</h3>
              <p>Share your details and we will contact you to arrange your visit.</p>
            </div>
            <span className="booking-form-badge">Free valuation</span>
          </div>
          <div className="mode-switch" role="group" aria-label="Service mode">
            <button className={serviceMode === "Branch Visit" ? "active" : ""} type="button" aria-pressed={serviceMode === "Branch Visit"} onClick={() => setServiceMode("Branch Visit")}>Branch Visit</button>
            <button className={serviceMode === "Doorstep Service" ? "active" : ""} type="button" aria-pressed={serviceMode === "Doorstep Service"} onClick={() => setServiceMode("Doorstep Service")}>Doorstep Valuation</button>
          </div>
          <div className="field-grid two">
            <label className="field"><span>Full name</span><input name="name" autoComplete="name" required minLength="2" maxLength="255" onInput={keepNameCharacters} placeholder="Enter your name" /></label>
            <label className="field"><span>Mobile number</span><input name="mobile" type="tel" inputMode="numeric" autoComplete="tel" required pattern="[0-9]{10}" minLength="10" maxLength="10" onInput={keepTenDigits} placeholder="10-digit mobile number" /></label>
            <label className="field"><span>Area</span><input name="area" autoComplete="address-level3" maxLength={160} required placeholder="e.g. Jayanagar" /></label>
            <label className="field"><span>Approx. gold weight</span><div className="input-unit"><input name="weight" type="number" min="0.1" step="0.1" placeholder="Optional" /><b>grams</b></div></label>
          </div>
          <button className="btn btn-gold btn-block" type="submit" disabled={submitting.booking}><SubmitLabel loading={submitting.booking}>{bookingIsDoorstep ? "Request Doorstep Valuation" : "Request Appointment"}</SubmitLabel></button>
          <p className="form-message" id="booking-message" role="status">{messages.booking}</p>
        </form>
      </div>
    </section>

  </main>

  {footer}

  <FormToast notification={toast} onClose={closeToast} />
    </div>
  );
}
