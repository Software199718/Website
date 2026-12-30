import { slugifyBranchName } from "./branch-values.mjs";

export function branchPath(branch) {
  return `/branches/${slugifyBranchName(branch.state)}/${slugifyBranchName(branch.city)}/${encodeURIComponent(branch.slug)}`;
}

export function matchesBranchRoute(branch, { state, city, slug }) {
  return branch.status === "active" && branch.slug === slug &&
    slugifyBranchName(branch.state) === state && slugifyBranchName(branch.city) === city;
}

export function branchMapQuery(branch) {
  if (branch.latitude != null && branch.longitude != null &&
      Number.isFinite(Number(branch.latitude)) && Number.isFinite(Number(branch.longitude))) {
    return `${Number(branch.latitude)},${Number(branch.longitude)}`;
  }
  return [branch.name, branch.address, branch.area, branch.city, branch.state, branch.pincode].filter(Boolean).join(", ");
}

export function branchDirections(branch) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branchMapQuery(branch))}`;
}

export function branchMapLink(branch) {
  const url = typeof branch.url === "string" ? branch.url.trim() : "";
  if (url) {
    try {
      const parsed = new URL(url);
      if (["http:", "https:"].includes(parsed.protocol) && !parsed.username && !parsed.password) return url;
    } catch {}
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branchMapQuery(branch))}`;
}

export function branchSchemaGeo(branch) {
  if (branch.latitude == null || branch.longitude == null) return undefined;
  const latitude = Number(branch.latitude);
  const longitude = Number(branch.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return undefined;
  const map = new URL(branchMapLink(branch));
  const query = map.searchParams.get("q") || map.searchParams.get("query");
  const coords = query?.match(/^(-?[\d.]+),(-?[\d.]+)$/);
  if (coords && (Math.abs(latitude - Number(coords[1])) > 0.00001 ||
      Math.abs(longitude - Number(coords[2])) > 0.00001)) return undefined;
  return { "@type": "GeoCoordinates", latitude, longitude };
}
