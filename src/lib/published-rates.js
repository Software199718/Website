import { getRates } from "./admin-db";
import { publishedRateStatus } from "./rate-freshness.mjs";
import { validateRates } from "./rate-values";

export async function getPublishedRates() {
  try {
    const publication = await getRates();
    const rates = validateRates(publication?.rates);
    return rates ? { rates, updatedAt: publication.updatedAt, status: publishedRateStatus(publication.updatedAt) } : null;
  } catch (error) {
    console.error("Initial public gold rate loading failed:", error);
    return null;
  }
}
