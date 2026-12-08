"use client";

import { useEffect, useRef, useState } from "react";
import { branchDirections } from "@/lib/branch-links.mjs";
import styles from "./locator.module.css";

let pendingGoogleMaps;
function loadGoogleMaps(key) {
  if (window.google?.maps?.Map) return Promise.resolve(window.google.maps);
  if (!pendingGoogleMaps) {
    pendingGoogleMaps = new Promise((resolve, reject) => {
      const tag = document.createElement("script");
      const url = new URL("https://maps.googleapis.com/maps/api/js");
      url.search = new URLSearchParams({ key, v: "weekly", loading: "async", callback: "aryanBranchMapReady" });
      window.aryanBranchMapReady = () => {
        delete window.aryanBranchMapReady;
        resolve(window.google.maps);
      };
      tag.onerror = () => {
        delete window.aryanBranchMapReady;
        tag.remove();
        pendingGoogleMaps = null;
        reject(new Error("Google Maps failed to load"));
      };
      tag.src = url.toString();
      tag.async = true;
      document.head.append(tag);
    });
  }
  return pendingGoogleMaps;
}

export default function GoogleBranchMap({ apiKey, results, origin, pin }) {
  const container = useRef(null);
  const mapRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!apiKey) return;
    let cancelled = false;
    const previousAuthFailure = window.gm_authFailure;
    const authFailure = () => { if (!cancelled) setError(true); previousAuthFailure?.(); };
    window.gm_authFailure = authFailure;
    loadGoogleMaps(apiKey).then(maps => {
      if (cancelled) return;
      mapRef.current = {
        maps,
        map: new maps.Map(container.current, {
          center: { lat: 13.4, lng: 78.4 }, zoom: 7, gestureHandling: "cooperative", streetViewControl: false,
        }),
      };
      setReady(true);
    }).catch(() => { if (!cancelled) setError(true); });
    return () => {
      cancelled = true;
      mapRef.current = null;
      if (window.gm_authFailure === authFailure) window.gm_authFailure = previousAuthFailure;
    };
  }, [apiKey]);

  useEffect(() => {
    const current = mapRef.current;
    if (!ready || !current) return;
    const { maps, map } = current;
    const bounds = new maps.LatLngBounds();
    const markers = [];
    const popup = new maps.InfoWindow({ maxWidth: 280 });
    function marker(point, title, branch) {
      const position = { lat: point[0], lng: point[1] };
      bounds.extend(position);
      const pinMarker = new maps.Marker({ map, position, title });
      markers.push(pinMarker);
      if (!branch) return;
      const card = document.createElement("div");
      card.className = styles.pinPopup;
      const name = document.createElement("strong");
      name.textContent = branch.name;
      const address = document.createElement("p");
      address.textContent = branch.address;
      const link = document.createElement("a");
      link.textContent = "Get directions";
      link.href = branchDirections({ ...branch, latitude: null, longitude: null })
        + (origin ? "&origin=" + encodeURIComponent(origin.join(",")) : "");
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.append(name, address, link);
      pinMarker.addListener("click", () => {
        popup.setContent(card);
        popup.setOptions({ ariaLabel: branch.name });
        popup.open({ map, anchor: pinMarker });
      });
    }
    for (const { branch, point } of results) {
      if (point) marker(point, branch.name, branch);
    }
    if (origin) marker(origin, pin ? "PIN " + pin : "Your location");
    if (markers.length === 1) {
      map.setCenter(bounds.getCenter());
      map.setZoom(15);
    } else if (markers.length > 1) {
      map.fitBounds(bounds, 36);
    }
    return () => {
      popup.close();
      for (const pinMarker of markers) {
        maps.event.clearInstanceListeners(pinMarker);
        pinMarker.setMap(null);
      }
    };
  }, [ready, results, origin, pin]);

  return <>
    <div className={styles.map} ref={container} aria-label="Google map of branch locations" hidden={!apiKey || error} />
    {(!apiKey || error) && <p role="status">The map is unavailable. Use the directions links in the results.</p>}
  </>;
}
