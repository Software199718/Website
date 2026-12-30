import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { SERVICE_PAGES } from "../src/lib/service-pages.mjs";
import { sanitizeTrackingData } from "../src/lib/contact-attribution.mjs";
import { GOOGLE_LEAD_TYPE } from "../src/lib/contact-summary.mjs";
import { DAILY_CONTACT_DUPLICATE_MESSAGE, isDailyContactDuplicate } from "../src/lib/contact-leads.mjs";

async function contactRoute() {
  const source = (await readFile(new URL("../src/app/api/contacts/route.js", import.meta.url), "utf8")).replace(/^import .*;\r?\n/gm, "").replace("export async function POST", "async function POST");
  const saved = [];
  const deps = { createContact: async value => { saved.push(value); return 1; }, findBranchByCode: async branchId => ({ branchId, status: "active", city: "Bengaluru" }), sanitizeTrackingData, GOOGLE_LEAD_TYPE, DAILY_CONTACT_DUPLICATE_MESSAGE, isDailyContactDuplicate, publishedBlogs: async () => [{ id: 1, title: "Gold guide" }], SERVICE_PAGES };
  const POST = new Function(...Object.keys(deps), source + "\nreturn POST;")(...Object.values(deps));
  return { POST, saved };
}

test("public forms accept blank gold weight and validate supplied weights", async () => {
  const { POST, saved } = await contactRoute();
  const submit = (businessType, weight) => POST(new Request("https://example.com/api/contacts", {
    method: "POST",
    body: JSON.stringify({
      name: "Test User", mobile: "9876543210", area: "Jayanagar", services: "Sell Gold", businessType, weight,
      blogId: businessType === "Blog Page" ? 1 : undefined,
      branchId: businessType === "Branch Form" ? "BR1" : undefined,
      releaseBank: "Test Bank", releasePlace: "Bengaluru",
    }),
  }));
  const services = Object.values(SERVICE_PAGES).map(service => service.title);
  for (const type of ["Banner Form", "Branch Visit", "Doorstep Service", "Branch Form", "Blog Page", "Contact Page", GOOGLE_LEAD_TYPE, ...services]) {
    for (const weight of ["", undefined, null, "12.5"]) {
      assert.equal((await submit(type, weight)).status, 201, type);
      assert.equal(saved.at(-1).weight, weight ? 12.5 : null, type);
    }
  }
  for (const weight of ["0", "-1", "abc", "100001"]) {
    assert.equal((await submit("Banner Form", weight)).status, 400);
  }
});

test("public forms pass city and area separately to persistence", async () => {
  const { POST, saved } = await contactRoute();
  for (const businessType of ["Banner Form", "Branch Visit", "Doorstep Service", "Blog Page", "Contact Page", GOOGLE_LEAD_TYPE]) {
    const response = await POST(new Request("https://example.com/api/contacts", { method: "POST", body: JSON.stringify({ name: "Test User", mobile: "9876543210", city: "Bengaluru", area: " Jayanagar ", weight: "10", services: "Sell Gold", preferredDate: "2026-12-01", preferredTime: "09:00-12:00", blogId: 1, businessType }) }));
    assert.equal(response.status, 201, businessType);
    assert.equal(saved.at(-1).city, "Bengaluru");
    assert.equal(saved.at(-1).area, "Jayanagar");
  }
});

test("simplified appointment forms do not require removed scheduling fields", async () => {
  const { POST, saved } = await contactRoute();
  const response = await POST(new Request("https://example.com/api/contacts", {
    method: "POST",
    body: JSON.stringify({ name: "Test User", mobile: "9876543210", area: " Jayanagar ", services: "Branch Visit", businessType: "Branch Visit" }),
  }));
  assert.equal(response.status, 201);
  assert.equal(saved[0].city, "");
  assert.equal(saved[0].area, "Jayanagar");
  assert.equal(saved[0].weight, null);
  assert.equal(saved[0].preferredDate, "");
  assert.equal(saved[0].preferredTime, "");
});
