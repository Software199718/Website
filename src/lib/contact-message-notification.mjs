import { buildContactVisitHeaders } from "./branch-visit-notification.mjs";
import { branchPath } from "./branch-links.mjs";

export const CONTACT_MESSAGE_ENDPOINT = "https://aryangold.in/api/integrations/contact-messages";
export const PUBLIC_SITE_ORIGIN = "https://aryangoldbuyers.com";

export function buildContactAcknowledgementMessage(contact) {
  return {
    idempotencyKey: `contact-ack:${contact.id}`,
    kind: "contact_acknowledgement",
    phone: contact.mobile,
  };
}

export function buildBranchVisitMessage(contact, branch, visit) {
  return {
    idempotencyKey: `branch-visit:${contact.id}:${branch.branchId}:${visit.visitDate}:${visit.visitTime}`,
    kind: "branch_visit",
    phone: contact.mobile,
    branchName: branch.name,
    branchUrl: `${PUBLIC_SITE_ORIGIN}${branchPath(branch)}`,
  };
}

export async function sendContactMessage(payload, send = (...args) => fetch(...args)) {
  const response = await send(CONTACT_MESSAGE_ENDPOINT, {
    method: "POST",
    headers: buildContactVisitHeaders(),
    body: JSON.stringify(payload),
    cache: "no-store",
    signal: AbortSignal.timeout(3_000),
  });
  if (!response.ok) throw new Error(`Contact messaging API returned HTTP ${response.status}.`);
  return response;
}

export function sendContactAcknowledgement(contact, send) {
  return sendContactMessage(buildContactAcknowledgementMessage(contact), send);
}

export function sendBranchVisitMessage(contact, branch, visit, send) {
  return sendContactMessage(buildBranchVisitMessage(contact, branch, visit), send);
}
