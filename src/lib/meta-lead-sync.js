import "server-only";
import { syncMetaLeadContacts } from "./admin-db";
import { syncMetaLeadSources } from "./meta-leads.mjs";

export function syncMetaLeadsFromSheet(fetcher = fetch) {
  return syncMetaLeadSources(syncMetaLeadContacts, fetcher);
}
