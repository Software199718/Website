"use client";
import Link from "next/link";
import VisitGuidance from "../VisitGuidance";
import { publishedRateStatus } from "@/lib/rate-freshness.mjs";

import { useEffect, useState } from "react";
import GoldCalculator from "../GoldCalculator";
import SiteHeader from "../SiteHeader";
import SiteFooter from "../SiteFooter";
import { validateRates } from "@/lib/rate-values";

const FALLBACK_RATES = {24: 14250, 22: 13062, 18: 10688};

export default function CalculatorPage() {
  const [rates, setRates] = useState(FALLBACK_RATES);
  const [status, setStatus] = useState("Published rates are loading; demo estimates shown until available.");
  const [live, setLive] = useState(false);

  useEffect(() => {
    let controller;
    let disposed = false;
    async function refreshRate() {
      controller?.abort();
      const request = new AbortController();
      controller = request;
      const timeout = setTimeout(() => request.abort(), 10000);
      try {
        const response = await fetch("/api/rates", { cache: "no-store", signal: request.signal });
        if (!response.ok) throw new Error("Rates unavailable");
        const data = await response.json();
        const nextRates = validateRates(data.rates);
        if (!nextRates) throw new Error("Invalid rates");
        if (disposed || controller !== request) return;
        setRates(nextRates);
        const publication = publishedRateStatus(data.updatedAt);
        setLive(publication.fresh);
        setStatus("");
      } catch {
        if (disposed || controller !== request) return;
        setRates(FALLBACK_RATES);
        setLive(false);
        setStatus("Published rates unavailable; demo estimates shown. Confirm with the branch.");
      } finally {
        clearTimeout(timeout);
      }
    }
    refreshRate();
    const interval = setInterval(refreshRate, 60000);
    return () => {
      disposed = true;
      controller?.abort();
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="aryan-home" data-theme="light">
      <SiteHeader calculatorPage />
      <main>
        <p role="status" className="container" style={{ minHeight: "3em", marginBlock: 0 }}>{!live && status}</p>
        <GoldCalculator rates={rates} live={live} standalone />
        <section className="container" aria-labelledby="calculator-units">
          <h2 id="calculator-units">Convert jewellery weight before estimating value</h2>
          <p>One pavan or savaran is 8 grams. Enter the number of pavan in the calculator in pavan mode.</p>
          <p>If your bill uses tola, confirm the unit weight shown on the bill. A standard tola is about 11.664 grams. Convert the weight, then enter it in grams.</p>
        </section>
        <div className="container"><p><Link href="/blogs/70-gram-gold-resale-estimate">See a worked 70 gram gold resale estimate</Link></p></div>
        <VisitGuidance topic="calculator" />
      </main>
      <SiteFooter />
    </div>
  );
}
