"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { branchDirections } from "@/lib/branch-links.mjs";
import styles from "./locator.module.css";

export default function BranchMap({ results, origin }) {
  const container = useRef(null);
  const mapRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import("leaflet").then(L => {
      if (cancelled) return;
      const map = L.map(container.current, { scrollWheelZoom: false }).setView([13.4, 78.4], 7);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);
      mapRef.current = { L, map };
      setReady(true);
    }).catch(() => { if (!cancelled) setFailed(true); });
    return () => {
      cancelled = true;
      mapRef.current?.map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready || !mapRef.current) return;
    const { L, map } = mapRef.current;
    const group = L.featureGroup().addTo(map);
    for (const { branch, point } of results) {
      if (!point) continue;
      const card = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = branch.name;
      const address = document.createElement("p");
      address.textContent = branch.address;
      const link = document.createElement("a");
      link.textContent = "Get directions";
      link.href = branchDirections(branch) + (origin ? "&origin=" + encodeURIComponent(origin.join(",")) : "");
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.append(name, address, link);
      L.circleMarker(point, { radius: 8, color: "#fff", weight: 2, fillColor: "#986716", fillOpacity: 1 })
        .bindPopup(card).addTo(group);
    }
    if (origin) L.circleMarker(origin, { radius: 6, color: "#185d9d", fillOpacity: 1 }).addTo(group);
    if (group.getLayers().length) map.fitBounds(group.getBounds(), { maxZoom: 15, padding: [24, 24] });
    else map.setView([13.4, 78.4], 7);
    return () => group.remove();
  }, [ready, results, origin]);

  return failed ? <p role="status">Map unavailable. Use the directions links above.</p>
    : <div ref={container} className={styles.map} aria-label="Branch map" />;
}
