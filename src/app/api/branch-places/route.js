export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const input = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (input.length < 2 || input.length > 120) return Response.json({ places: [] });
  const key = process.env.BRANCH_GOOGLE_DRIVING_KEY;
  const unavailable = () => Response.json({ message: "Area suggestions are temporarily unavailable." }, { status: 503 });
  if (!key) return unavailable();
  try {
    const response = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "suggestions.placePrediction.placeId,suggestions.placePrediction.structuredFormat",
      },
      body: JSON.stringify({
        input, includedRegionCodes: ["in"], languageCode: "en", regionCode: "in",
        locationBias: { circle: { center: { latitude: 12.97, longitude: 77.59 }, radius: 45000 } },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return unavailable();
    const data = await response.json();
    const places = (data.suggestions ?? []).flatMap(({ placePrediction: p }) => {
      const name = p?.structuredFormat?.mainText?.text;
      return p?.placeId && name ? [{ id: p.placeId, name, context: p.structuredFormat.secondaryText?.text ?? "" }] : [];
    });
    return Response.json({ places }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return unavailable();
  }
}
