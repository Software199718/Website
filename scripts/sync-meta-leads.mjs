import nextEnv from "@next/env";
import { syncMetaLeadContacts } from "../src/lib/admin-db.js";
import { syncMetaLeadSources } from "../src/lib/meta-leads.mjs";

nextEnv.loadEnvConfig(process.cwd());
try {
  const totals = await syncMetaLeadSources(syncMetaLeadContacts, fetch, result => console.log(JSON.stringify(result)));
  console.log(JSON.stringify(totals));
  process.exit(0);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
