"use client";

import { useEffect, useMemo, useState } from "react";
import { branchMapLink, branchDirections } from "@/lib/branch-links.mjs";
import GoogleBranchMap from "./GoogleBranchMap";
import styles from "./locator.module.css";

function distance(origin, point) {
  const rad = value => value * Math.PI / 180;
  const a = Math.sin(rad(point[0] - origin[0]) / 2) ** 2
    + Math.cos(rad(origin[0])) * Math.cos(rad(point[0])) * Math.sin(rad(point[1] - origin[1]) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(a, 1)));
}

export default function Locator({ branches, mapKey }) {
  const [draft, setDraft] = useState("");
  const [copyNotice, setCopyNotice] = useState(null);

  useEffect(() => {
    if (!copyNotice || copyNotice.message) return;
    const timer = setTimeout(() => setCopyNotice(null), 2000);
    return () => clearTimeout(timer);
  }, [copyNotice]);

  async function copyLocation(branch) {
    const message = `Your nearest branch is ${branch.name}. Here’s the location: ${branchMapLink(branch)}. When would you like to visit?`;
    try {
      await navigator.clipboard.writeText(message);
      setCopyNotice({ branchId: branch.branchId, text: "Message copied to clipboard." });
    } catch {
      setCopyNotice({ branchId: branch.branchId, text: "Copy this message manually.", message });
    }
  }

  const [query, setQuery] = useState("");
  const [location, setLocation] = useState(null);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState("");
  const pin = /^[1-9]\d{5}$/.test(query) ? query : "";
  const [lookup, setLookup] = useState(null);
  const pinResult = lookup?.pin === pin ? lookup : null;
  const origin = location || pinResult?.point;
  const [driving, setDriving] = useState(null);
  const routes = driving?.pin === pin ? driving.routes : null;

  useEffect(() => {
    if (!pinResult?.point) return;
    const controller = new AbortController();
    fetch("/api/branch-driving?" + new URLSearchParams({ pin, provider: "google" }), { signal: controller.signal, cache: "no-store" })
      .then(response => response.ok ? response.json() : { routes: {} })
      .then(data => { if (!controller.signal.aborted) setDriving({ pin, routes: data.routes }); })
      .catch(() => { if (!controller.signal.aborted) setDriving({ pin, routes: {} }); });
    return () => controller.abort();
  }, [pin, pinResult]);

  useEffect(() => {
    if (!pin) return;
    const controller = new AbortController();
    fetch("/branch-pin-centers.json", { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error("PIN directory unavailable");
        return response.json();
      })
      .then(directory => setLookup({ pin, point: directory[pin] ?? null }))
      .catch(() => {
        if (!controller.signal.aborted) setLookup({ pin, point: null });
      });
    return () => controller.abort();
  }, [pin]);
  const results = useMemo(() => branches.filter(branch =>
    !query || Boolean(origin) || [branch.name, branch.city, branch.area, branch.address, branch.pincode].some(field => String(field ?? "").toLowerCase().includes(query)))
    .map(branch => {
      const point = branch.latitude != null && branch.longitude != null ? [branch.latitude, branch.longitude] : null;
      return { branch, point, km: origin && point ? distance(origin, point) : null };
    }).sort((a, b) => {
      const driveA = routes?.[a.branch.branchId]?.metres;
      const driveB = routes?.[b.branch.branchId]?.metres;
      if (driveA != null || driveB != null) return (driveA ?? Infinity) - (driveB ?? Infinity);
      return (a.km ?? Infinity) - (b.km ?? Infinity);
    }).slice(0, origin ? 5 : undefined), [branches, query, origin, routes]);

  function locate() {
    setError("");
    if (!navigator.geolocation) { setError("Location is unavailable. Search by PIN code or area."); return; }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setDraft("");
      setQuery("");
      setLocation([coords.latitude, coords.longitude]);
      setLocating(false);
    }, () => {
      setError("Couldn’t get your location. Search by PIN code or area.");
      setLocating(false);
    }, { timeout: 10000 });
  }

  return <div className={styles.page}>
    <header className={styles.hero}>
      <h1>Find a branch near you</h1>
      <p>Search for an Aryan Gold Buyers branch and get driving directions.</p>
    </header>
    <div className={styles.content}>
    <form className={styles.search} onSubmit={event => {
      event.preventDefault();
      setQuery(draft.trim().toLowerCase());
      setLocation(null);
      setError("");
    }}>
      <label htmlFor="branch-search">PIN code, area or branch</label>
      <input id="branch-search" type="search" value={draft} onChange={event => setDraft(event.target.value)} placeholder="560070 or Jayanagar" />
      <button type="submit">Search</button>
      <button className={styles.secondary} type="button" onClick={locate} disabled={locating}>{locating ? "Finding location…" : "Use my location"}</button>
      {(query || location) && <button className={styles.secondary} type="button" onClick={() => { setDraft(""); setQuery(""); setLocation(null); setError(""); }}>Show all</button>}
    </form>
    {error && <p role="status">{error}</p>}
    <div className={styles.layout}>
      <section aria-label="Branch results" className={styles.results}>
        <p role="status">{pin && !pinResult ? "Looking up PIN code…" : origin ? (pin ? "Closest locations to PIN " + pin : "Closest locations to you") : results.length + (results.length === 1 ? " location" : " locations")}</p>
        {pinResult?.point && <p>Driving estimates start from the PIN area and exclude live traffic. <a href="https://www.data.gov.in/catalog/all-india-pincode-directory-through-webservice">India Post PIN data</a></p>}
        {!results.length && (!pin || pinResult) && (branches.length ? <p>No matching locations. Try a nearby area or <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Aryan Gold Buyers near " + query)}>search Google Maps</a>.</p> : <p>Branch locations are temporarily unavailable.</p>)}
        {pinResult?.point && <p><span style={{ fontFamily: "Roboto, Arial, sans-serif", fontWeight: 600 }}>Google Maps</span> driving estimates</p>}
        {results.length > 0 && <div className={styles.cardRow} role="region" aria-label="Scrollable branch cards" tabIndex={0}>
        {results.map(({ branch }) => <article key={branch.branchId}>
          <h2>{branch.name}</h2>
          <p>{branch.address}</p>
          {pinResult?.point && <p>{routes?.[branch.branchId]
            ? <>{(routes[branch.branchId].metres / 1000).toFixed(1)} km driving · about {Math.max(1, Math.round(routes[branch.branchId].seconds / 60))} min</>
            : routes ? "Driving estimate unavailable" : "Calculating driving distance…"}</p>}
          <div className={styles.actions}>
            <a href={branchMapLink(branch)} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            <a href={branchDirections({ ...branch, latitude: null, longitude: null }) + (pinResult?.point ? "&origin=" + encodeURIComponent(pinResult.point.join(",")) : "")} target="_blank" rel="noopener noreferrer">Directions</a>
            <button type="button" onClick={() => copyLocation(branch)}>Share location</button>
          </div>
          {copyNotice?.branchId === branch.branchId && <div className={copyNotice.message ? styles.copyNotice : styles.copyToast}>
            <p role="status">{copyNotice.text}</p>
            {copyNotice.message && <textarea aria-label="Branch message" readOnly value={copyNotice.message} onFocus={event => event.currentTarget.select()} />}
          </div>}
        </article>)}
        </div>}
      </section>
      <div className={styles.mapPanel}>
        <GoogleBranchMap apiKey={mapKey} results={results} origin={origin} pin={pin} />
      </div>
    </div>
    </div>
  </div>;
}
