import { getPublicBranches } from "@/lib/public-branches";
import pinCenters from "../../../../public/branch-pin-centers.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const pending = new Map();
let nextRequestAt = 0;

async function routeDistances(origin, branches, key) {
  const url = new URL("https://maps.googleapis.com/maps/api/distancematrix/json");
  url.search = new URLSearchParams({
    origins: origin.join(","),
    destinations: branches.map(branch => [branch.latitude, branch.longitude].join(",")).join("|"),
    mode: "driving",
    key,
  });
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(6500) });
  if (!response.ok) throw new Error("Google driving estimates unavailable");
  const data = await response.json();
  const elements = data.rows?.[0]?.elements;
  if (data.status !== "OK" || !Array.isArray(elements) || elements.length !== branches.length) {
    throw new Error("Invalid Google driving response");
  }
  return Object.fromEntries(branches.flatMap((branch, index) => {
    const entry = elements[index];
    if (entry.status !== "OK" || !Number.isFinite(entry.distance?.value) || !Number.isFinite(entry.duration?.value)) return [];
    return [[branch.branchId, { metres: entry.distance.value, seconds: entry.duration.value }]];
  }));
}

export async function GET(request) {
  const pin = new URL(request.url).searchParams.get("pin") ?? "";
  const origin = /^[1-9]\d{5}$/.test(pin) ? pinCenters[pin] : null;
  if (!origin) return Response.json({ message: "PIN code not found." }, { status: 404 });
  const key = process.env.BRANCH_GOOGLE_DRIVING_KEY;
  if (!key) return Response.json({ message: "Driving estimates temporarily unavailable." }, { status: 503 });

  const branches = (await getPublicBranches()).filter(branch =>
    Number.isFinite(branch.latitude) && Number.isFinite(branch.longitude)).slice(0, 25);
  if (!branches.length) return Response.json({ routes: {} });
  const requestKey = JSON.stringify([origin, branches.map(({ branchId, latitude, longitude }) => [branchId, latitude, longitude])]);
  let promise = pending.get(requestKey);
  if (!promise) {
    const now = Date.now();
    if (now < nextRequestAt) return Response.json({ message: "Driving estimates are busy. Try again shortly." }, { status: 503, headers: { "Retry-After": "1" } });
    nextRequestAt = now + 1000;
    promise = routeDistances(origin, branches, key).finally(() => pending.delete(requestKey));
    pending.set(requestKey, promise);
  }
  try {
    return Response.json({ routes: await promise }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ message: "Driving estimates temporarily unavailable." }, { status: 503 });
  }
}
