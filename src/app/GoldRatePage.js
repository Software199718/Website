"use client";
import { publishedRateStatus } from "@/lib/rate-freshness.mjs";
import { useEffect, useState } from "react";
import Link from "next/link";
import GoldRateSection from "./GoldRateSection";
import GoldCalculator from "./GoldCalculator";
import { validateRates } from "@/lib/rate-values";
const FALLBACK_RATES = {24: 14250, 22: 13062, 18: 10688};
export default function GoldRatePage({ initialPublication }) {
  const [rates, setRates] = useState(initialPublication?.rates ?? FALLBACK_RATES);
  const [publishedStatus, setPublishedStatus] = useState(initialPublication ? "" : "Loading published gold rates...");
  const [live, setLive] = useState(initialPublication?.status.fresh ?? false);
  const [loading, setLoading] = useState(!initialPublication);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let controller;
    let disposed = false;
    async function refresh() {
      controller?.abort();
      const request = new AbortController();
      controller = request;
      setLoading(true);
      const timeout = setTimeout(() => request.abort(), 10000);
      try {
        const response = await fetch("/api/rates", {cache: "no-store", signal: request.signal});
        if (!response.ok) throw new Error("Rates unavailable");
        const data = await response.json();
        const values = validateRates(data.rates);
        if (!values) throw new Error("Invalid rates");
        if (disposed || controller !== request) return;
        setRates(values);
        const status = publishedRateStatus(data.updatedAt);
        setLive(status.fresh);
        setPublishedStatus("");
      } catch {
        if (disposed || controller !== request) return;
        setRates(FALLBACK_RATES);
        setLive(false);
        setPublishedStatus("Published rates unavailable - showing demo fallback rates");
      } finally {
        clearTimeout(timeout);
        if (!disposed && controller === request) setLoading(false);
      }
    }
    refresh();
    const interval = setInterval(refresh, 60000);
    return () => { disposed = true; controller?.abort(); clearInterval(interval); };
  }, [attempt]);
  return (
    <>
      <GoldRateSection standalone rates={rates} live={live} loading={loading}
        rateStatus={publishedStatus}
        fetchRates={() => setAttempt(value => value + 1)} />
      <div className="container">
        <p><Link href="/gold-rate/bengaluru">Gold rate today in Bangalore</Link> · <Link href="/gold-rate/chennai">Gold rate today in Chennai</Link> · <Link href="/gold-rate/hosur">Gold rate today in Hosur</Link></p>
        <p>Checking today’s gold rate in Bengaluru, Chennai or Hosur? Use the purity and per-gram rate shown above as your reference. A branch confirms what it can offer after weighing and testing your gold. See the <Link href="/sell-gold-bengaluru">Bengaluru selling guide</Link>, the <Link href="/sell-gold-chennai">Chennai selling guide</Link>, or the <Link href="/branches/tamil-nadu/hosur/hosur">Hosur branch</Link>.</p>
        <p>For the cost of a 1 g gold coin, check the purity and ask the seller about any coin premium. If you already own the coin, use the published rate for a starting estimate and ask a buyer whether it assesses that type of coin. Our <Link href="/blogs/one-gram-ten-gram-gold-selling-rate">per-gram and per-10-gram guide</Link> shows how to compare the units.</p>
        <p><Link href="/branches">Check branch hours before a weekend or holiday visit</Link></p>
        <p><Link href="/blogs/weekend-gold-valuation-india">How weekend gold rates work in India</Link> · <Link href="/blogs/gold-fixing-benchmark-vs-jewellery-quote">How gold fixing relates to your quote</Link></p>
      </div>
      <GoldCalculator rates={rates} live={live} bookingHref="/#booking" />
    </>
  );
}
