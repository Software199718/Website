"use client";

import { useEffect, useMemo, useState } from "react";
import { branchMapLink, branchDirections } from "@/lib/branch-links.mjs";
import BranchMap from "./BranchMap";
import styles from "./locator.module.css";

function distance(origin, point) {
  const rad = value => value * Math.PI / 180;
  const a = Math.sin(rad(point[0] - origin[0]) / 2) ** 2
    + Math.cos(rad(origin[0])) * Math.cos(rad(point[0])) * Math.sin(rad(point[1] - origin[1]) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(a, 1)));
}

export default function Locator({ branches }) {
  const [draft, setDraft] = useState("");
  const [showAreas, setShowAreas] = useState(false);
  const [areas, setAreas] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [searchingArea, setSearchingArea] = useState(false);
  const areaTerm = draft.trim();
  const wantsAreas = showAreas && areaTerm.length >= 2 && !/^\d+$/.test(areaTerm);

  async function findPlaces(term, signal) {
    const response = await fetch("/branch-areas.json", { signal });
    if (!response.ok) throw new Error("Area search is temporarily unavailable.");
    const areaIndex = await response.json();
    const query = term.toLowerCase();
    return areaIndex.filter(([name, , city]) => name.toLowerCase().includes(query) || city.toLowerCase() === query)
      .sort(([a], [b]) => Number(b.toLowerCase().startsWith(query)) - Number(a.toLowerCase().startsWith(query)) || a.localeCompare(b))
      .slice(0, 8)
      .map(([name, pin, context]) => ({ id: name + ":" + pin, name, pin, context }));
  }

  useEffect(() => {
    if (!wantsAreas) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const places = await findPlaces(areaTerm, controller.signal);
        if (!controller.signal.aborted) setAreas({ term: areaTerm, places });
      } catch {
        if (!controller.signal.aborted) setAreas({ term: areaTerm, places: [] });
      }
    }, 300);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [wantsAreas, areaTerm]);

  const matchingAreas = wantsAreas && areas?.term === areaTerm ? areas.places : [];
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
  const pin = selectedPlace?.pin || (/^[1-9]\d{5}$/.test(query) ? query : "");
  const [lookup, setLookup] = useState(null);
  const pinResult = lookup?.pin === pin ? lookup : null;

  const origin = location || pinResult?.point;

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
  const results = useMemo(() => {
    const exact = branches.filter(branch => [branch.name, branch.city, branch.area].some(value => value?.toLowerCase() === query));
    const candidates = !origin && exact.length ? exact : branches;
    return candidates.filter(branch =>
    !query || Boolean(origin) || [branch.name, branch.city, branch.area, branch.address, branch.pincode].some(field => String(field ?? "").toLowerCase().includes(query)))
    .map(branch => {
      const point = branch.latitude != null && branch.longitude != null ? [branch.latitude, branch.longitude] : null;
      return { branch, point, km: origin && point ? distance(origin, point) : null };
    }).sort((a, b) => {
      if (pin) {
        const match = Number(b.branch.pincode === pin) - Number(a.branch.pincode === pin);
        if (match) return match;
      }
      return (a.km ?? Infinity) - (b.km ?? Infinity);
    })
    .slice(0, origin ? 5 : undefined);
  }, [branches, query, origin, pin]);

  function selectArea(place) {
    setDraft(place.name);
    setSelectedPlace(place);
    setQuery(place.name.toLowerCase());
    setLocation(null);
    setShowAreas(false);
    setError("");
  }

  async function submitSearch(event) {
    event.preventDefault();
    setShowAreas(false);
    setSelectedPlace(null);
    setLocation(null);
    setError("");
    const term = areaTerm.toLowerCase();
    const direct = branches.some(branch => branch.name.toLowerCase() === term);
    if (!term || /^\d+$/.test(term) || direct) { setQuery(term); return; }
    setSearchingArea(true);
    try {
      const places = areas?.term === areaTerm && areas.places.length ? areas.places : await findPlaces(areaTerm);
      if (places.length) selectArea(places[0]);
      else setQuery(term);
    } catch (error) {
      setQuery(term);
      setError(error.message);
    } finally {
      setSearchingArea(false);
    }
  }

  function locate() {
    setShowAreas(false);
    setSelectedPlace(null);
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

  return <div id="branch-map" className={styles.page} style={{ scrollMarginTop: "100px" }}>
    <header className={styles.hero}>
      <h1>Find a branch near you</h1>
      <p>Looking for old gold buyers near you? Search by PIN code, area or branch to find your nearest Aryan Gold Buyers location and get driving directions.</p>
    </header>
    <div className={styles.content}>
    <nav className={styles.contactActions} aria-label="Contact Aryan Gold Buyers">
      <a href="tel:+919117125555">Call Aryan</a>
      <a href="https://api.whatsapp.com/send?phone=919117125555" target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </nav>
    <form className={styles.search} onSubmit={submitSearch}>
      <label htmlFor="locator-search">PIN code, area or branch</label>
      <div className={styles.areaSearch} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setShowAreas(false); }}
        onKeyDown={event => { if (event.key === "Escape") setShowAreas(false); }}>
        <input id="locator-search" type="search" value={draft} autoComplete="off" disabled={searchingArea}
          onFocus={() => setShowAreas(true)}
          onChange={event => { setDraft(event.target.value); setShowAreas(true); }}
          placeholder="560070 or Rajajinagar" />
        {matchingAreas.length > 0 && <ul className={styles.areaSuggestions} aria-label="Area suggestions">
          {matchingAreas.map(area => <li key={area.id}>
            <button type="button" onClick={() => selectArea(area)}>
              <strong>{area.name}</strong><span>{area.context}</span>
            </button>
          </li>)}

        </ul>}
      </div>
      <button type="submit" disabled={searchingArea}>{searchingArea ? "Searching…" : "Search"}</button>
      <button className={styles.secondary} type="button" onClick={locate} disabled={locating || searchingArea}>{locating ? "Finding location…" : "Use my location"}</button>
      {(query || location) && <button className={styles.secondary} type="button" disabled={searchingArea} onClick={() => { setDraft(""); setQuery(""); setLocation(null); setError(""); setSelectedPlace(null); setShowAreas(false); }}>Show all</button>}
    </form>
    {error && <p role="status">{error}</p>}
    <div className={styles.layout}>
      <section aria-label="Branch results" className={styles.results}>
        <p role="status">{pin && !pinResult ? "Looking up PIN code…" : origin ? (selectedPlace ? "Closest locations to " + selectedPlace.name : pin ? "Closest locations to PIN " + pin : "Closest locations to you") : results.length + (results.length === 1 ? " location" : " locations")}</p>
        {pinResult?.point && <p>Branches matching the PIN appear first. Distances are approximate and measured from the PIN area. <a href="https://www.data.gov.in/catalog/all-india-pincode-directory-through-webservice">India Post PIN data</a></p>}
        {!results.length && (!pin || pinResult) && (branches.length ? <p>No matching locations. Try a nearby area or <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Aryan Gold Buyers near " + query)}>search Google Maps</a>.</p> : <p>Branch locations are temporarily unavailable.</p>)}
        {results.length > 0 && <div className={styles.cardRow} role="region" aria-label="Scrollable branch cards" tabIndex={0}>
        {results.map(({ branch, km }) => <article key={branch.branchId}>
          <h2>{branch.name}</h2>
          <p>{branch.address}</p>
          {km != null && <p>{km.toFixed(1)} km straight-line distance</p>}
          <div className={styles.actions}>
            <a href={branchMapLink(branch)} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            <a href={branchDirections(branch) + (origin && (pin || selectedPlace) ? "&origin=" + encodeURIComponent(origin.join(",")) : "")} target="_blank" rel="noopener noreferrer">Directions</a>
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
        <BranchMap results={results} origin={origin} />
      </div>
    </div>
    </div>
  </div>;
}
