"use client";

import HomeResponsiveImage from "./HomeResponsiveImage";
import calculatorSmall from "../../public/home-mobile/calculator-gold-bars-360.webp";
import calculatorLarge from "../../public/home-mobile/calculator-gold-bars-560.webp";
import goldBars from "../../public/buy-gold-bars.webp";
import { useEffect, useRef, useState } from "react";

const gramsPerPavan = 8;
const grams = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 4 });

const rupees = new Intl.NumberFormat("en-IN", {style: "currency", currency: "INR", maximumFractionDigits: 0});

function AnimatedAmount({ value }) {
  const number = useRef(null);
  const displayed = useRef(value);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const from = displayed.current;
    let frame;
    const finish = () => {
      cancelAnimationFrame(frame);
      displayed.current = value;
      number.current.textContent = rupees.format(value);
    };
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / 420, 1);
      displayed.current = from + (value - from) * (1 - Math.pow(1 - progress, 3));
      number.current.textContent = rupees.format(displayed.current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    if (motion.matches || from === value) finish();
    else frame = requestAnimationFrame(tick);
    motion.addEventListener("change", finish);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", finish);
    };
  }, [value]);

  return <strong id="estimate-value"><span ref={number} aria-hidden="true">{rupees.format(value)}</span><span className="amount-accessible">{rupees.format(value)}</span></strong>;
}

export default function GoldCalculator({ rates, live = false, standalone = false, bookingHref = standalone ? "/#booking" : "#booking" }) {
  const [weight, setWeight] = useState("10");
  const [purity, setPurity] = useState("24");
  const [unit, setUnit] = useState("grams");
  const rate = rates[purity];
  const numericWeight = Number(weight);
  const enteredWeight = Number.isFinite(numericWeight) ? Math.max(0, numericWeight) : 0;
  const weightInGrams = unit === "pavan" ? enteredWeight * gramsPerPavan : enteredWeight;
  const estimate = weightInGrams * rate;
  const Heading = standalone ? "h1" : "h2";

  return (
    <section className="gold-calc-section" id="calculator" aria-labelledby="gold-calc-title">
      <div className="gold-calc-inner">
        <div className="gold-calc-image">
          <HomeResponsiveImage mobileImages={[calculatorSmall, calculatorLarge]} src={goldBars} quality={65} alt="Gold bars stacked on deep green velvet" fill loading={standalone ? "eager" : "lazy"} fetchPriority={standalone ? "high" : undefined} sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
        <div className="gold-calc-content">
          <div className="gold-calc-intro reveal">
            <Heading id="gold-calc-title">{standalone ? <>How to Calculate<br /><span>Old Gold Value</span></> : <>What Could Your<br /><span>Gold Be Worth?</span></>}</Heading>
            <p>Get an indicative estimate before visiting us.</p>
          </div>
          <div className="gold-calc-panel reveal delay-1">
            <label className="gold-calc-label" htmlFor="gold-purity">Gold Purity</label>
            <select className="gold-calc-purity" id="gold-purity" value={purity} onChange={(event) => setPurity(event.target.value)}>
              {standalone && Number.isFinite(rates[18]) && <option value="18">18K Gold</option>}
              <option value="22">22K Gold</option>
              <option value="24">24K Gold</option>
            </select>
            <label className="gold-calc-label" htmlFor="gold-weight">Enter Gold Weight</label>
            <div className="gold-calc-weight">
              <input id="gold-weight" type="number" min="0" step={standalone ? "any" : "0.1"} value={weight} onChange={(event) => setWeight(event.target.value)} inputMode="decimal" />
              {standalone ? <select aria-label="Weight unit" value={unit} onChange={(event) => {
                const nextUnit = event.target.value;
                if (weight !== "") setWeight(String(nextUnit === "pavan" ? weightInGrams / gramsPerPavan : weightInGrams));
                setUnit(nextUnit);
              }}>
                <option value="grams">Grams</option>
                <option value="pavan">Pavan / savaran</option>
              </select> : <span>grams</span>}
            </div>
            {unit === "pavan" && <p className="gold-calc-note" aria-live="polite">Equivalent weight: {grams.format(weightInGrams)} g. One pavan is 8 g.</p>}
            <div className="gold-calc-rate"><span>{live ? "Current" : "Indicative"} {purity}K Gold Rate</span><strong>{rupees.format(rate)} <small>/ gram</small></strong></div>
            <div className="gold-calc-value"><span>Estimated Metal Value</span><AnimatedAmount value={Number.isFinite(estimate) ? estimate : 0} /></div>
            <a className="gold-calc-button" href={bookingHref}>Get Exact Valuation <span aria-hidden="true">→</span></a>
            <p className="gold-calc-note"><b>* Calculator values are indicative estimates. Final purchase value requires physical evaluation.*</b></p>
          </div>
        </div>
      </div>
    </section>
  );
}
