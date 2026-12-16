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
  const [publishedStatus, setPublishedStatus] = useState(initialPublication?.status.label ?? "");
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
        setPublishedStatus(status.label);
      } catch {
        if (disposed || controller !== request) return;
        setRates(FALLBACK_RATES);
        setLive(false);
        setPublishedStatus("");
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
        rateStatus={publishedStatus || (loading ? "Loading published gold rates..." : "Published rates unavailable - showing demo fallback rates")}
        fetchRates={() => setAttempt(value => value + 1)} />
      <div className="container">
        <p><Link href="/branch-locator">Find a branch to confirm your gold selling price</Link> before visiting.</p>
        <p><Link href="/branches">Check branch hours before a weekend or holiday visit</Link></p>
        <p><Link href="/blogs/weekend-gold-valuation-india">How weekend gold rates work in India</Link> · <Link href="/blogs/gold-fixing-benchmark-vs-jewellery-quote">How gold fixing relates to your quote</Link></p>
      </div>
      <GoldCalculator rates={rates} live={live} bookingHref="/#booking" />
    </>
  );
}
