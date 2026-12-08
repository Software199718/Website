import test from "node:test";
import assert from "node:assert/strict";
import {
  CONTACT_MESSAGE_ENDPOINT,
  buildBranchVisitMessage,
  buildContactAcknowledgementMessage,
  sendContactMessage,
} from "../src/lib/contact-message-notification.mjs";

test("contact acknowledgement uses a stable idempotency key, template kind, and customer mobile", () => {
  assert.deepEqual(buildContactAcknowledgementMessage({ id: 42, mobile: "9876543210" }), {
    idempotencyKey: "contact-ack:42",
    kind: "contact_acknowledgement",
    phone: "9876543210",
  });
});

test("branch visit message maps the selected branch name and URL", () => {
  assert.deepEqual(
    buildBranchVisitMessage(
      { id: 7, mobile: "9876543210" },
      {
        branchId: "AGBPL001",
        name: "Malleswaram",
        slug: "malleswaram",
        city: "Bengaluru",
        state: "Karnataka",
        url: "https://www.google.com/maps/place/unsafe-external-link",
      },
      { visitDate: "2026-12-01", visitTime: "14:30" },
    ),
    {
      idempotencyKey: "branch-visit:7:AGBPL001:2026-12-01:14:30",
      kind: "branch_visit",
      phone: "9876543210",
      branchName: "Malleswaram",
      branchUrl: "https://aryangoldbuyers.com/branches/karnataka/bengaluru/malleswaram",
    },
  );
});

test("contact messages use the authenticated billing integration", async () => {
  const previous = process.env.CONTACT_VISIT_WEBHOOK_SECRET;
  process.env.CONTACT_VISIT_WEBHOOK_SECRET = "test-secret";
  let request;
  try {
    await sendContactMessage({ idempotencyKey: "contact-ack:42", kind: "contact_acknowledgement", phone: "9876543210" }, async (url, options) => {
      request = { url, options };
      return new Response("{}", { status: 200 });
    });
  } finally {
    if (previous === undefined) delete process.env.CONTACT_VISIT_WEBHOOK_SECRET;
    else process.env.CONTACT_VISIT_WEBHOOK_SECRET = previous;
  }
  assert.equal(request.url, CONTACT_MESSAGE_ENDPOINT);
  assert.equal(request.options.headers.Authorization, "Bearer test-secret");
  assert.deepEqual(JSON.parse(request.options.body), { idempotencyKey: "contact-ack:42", kind: "contact_acknowledgement", phone: "9876543210" });
});
