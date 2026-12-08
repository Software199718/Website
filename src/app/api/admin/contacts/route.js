import { AdminAccessError, canAccessContactStatus } from "@/lib/admin-access.mjs";
import { authorizeAdminRequest, adminApiError } from "@/lib/admin-auth";
import { createManualContact, findBranchByCode, findContactById, getContactPage, getContactSummary, updateContact } from "@/lib/admin-db";
import { buildBranchVisitNotification, sendBranchVisitNotification } from "@/lib/branch-visit-notification.mjs";
import { buildBranchVisitMessage, sendContactMessage } from "@/lib/contact-message-notification.mjs";
import { resolveContactFilters } from "@/lib/contact-filters.mjs";
import { CONTACT_FORM_TYPES } from "@/lib/contact-summary.mjs";
import { validateManualContact } from "@/lib/manual-contact.mjs";
import { CONTACT_STATUS_OPTIONS, normalizeBranchVisit, normalizeContactStatus, VISITING_BRANCH_STATUS } from "@/lib/contact-status.mjs";

const BUSINESS_TYPES = new Set(CONTACT_FORM_TYPES);
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(request) {
  try { await authorizeAdminRequest(request, "contact"); } catch (error) { return adminApiError(error); }

  let body;
  try { body = await request.json(); } catch {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }

  let contact;
  try { contact = validateManualContact(body); } catch (error) {
    return Response.json({ message: error.message }, { status: 400 });
  }

  try {
    const id = await createManualContact(contact);
    return Response.json({ id, callbackDate: contact.callbackDate, message: "Incoming-call enquiry added." }, { status: 201 });
  } catch (error) {
    console.error("Unable to add manual contact:", error);
    return Response.json({ message: "Unable to add the enquiry. Please try again." }, { status: 500 });
  }
}

export async function PATCH(request) {
  let admin;
  try { admin = await authorizeAdminRequest(request); } catch (error) { return adminApiError(error); }
  let body;
  try { body = await request.json(); } catch {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }
  if (!body || !Number.isSafeInteger(body.id) || body.id < 1 ||
      (body.comment !== undefined && (typeof body.comment !== "string" || body.comment.length > 2000)) ||
      (body.status === undefined && body.comment === undefined)) {
    return Response.json({ message: "Enter a valid status and a comment of up to 2,000 characters." }, { status: 400 });
  }
  try {
    const contact = await findContactById(body.id);
    if (!contact) return Response.json({ message: "Contact not found." }, { status: 404 });
    if (!canAccessContactStatus(admin, contact.status)) throw new AdminAccessError("You do not have access to this contact.", 403);
  } catch (error) { return adminApiError(error); }
  const changes = {};
  const responseChanges = {};
  let notificationPayload = null;
  let customerMessagePayload = null;
  if (body.status !== undefined) {
    let normalizedStatus;
    try { normalizedStatus = normalizeContactStatus(body.status, body.callbackDate); } catch (error) {
      return Response.json({ message: error.message }, { status: 400 });
    }
    changes.status = normalizedStatus.status;
    changes.callback_date = normalizedStatus.callbackDate || null;
    responseChanges.status = normalizedStatus.status;
    responseChanges.callbackDate = normalizedStatus.callbackDate;

    if (normalizedStatus.status === VISITING_BRANCH_STATUS) {
      let visit;
      try { visit = normalizeBranchVisit(body.visitBranchId, body.visitDate, body.visitTime); } catch (error) {
        return Response.json({ message: error.message }, { status: 400 });
      }

      try {
        const [branch, contact] = await Promise.all([
          findBranchByCode(visit.branchId),
          findContactById(body.id),
        ]);
        if (!contact) return Response.json({ message: "Contact not found." }, { status: 404 });
        if (!branch || branch.status !== "active") {
          return Response.json({ message: "Select an active branch for the visit." }, { status: 400 });
        }
        changes.visit_branch_id = visit.branchId;
        changes.visit_date = visit.visitDate;
        changes.visit_time = visit.visitTime;
        responseChanges.visitBranchId = visit.branchId;
        responseChanges.visitBranchName = branch.name;
        responseChanges.visitDate = visit.visitDate;
        responseChanges.visitTime = visit.visitTime;
        notificationPayload = buildBranchVisitNotification(contact, branch, visit);
        customerMessagePayload = buildBranchVisitMessage(contact, branch, visit);
      } catch (error) {
        console.error("Unable to validate branch visit:", error);
        return Response.json({ message: "Unable to validate the branch visit. Please try again." }, { status: 500 });
      }
    } else {
      changes.visit_branch_id = null;
      changes.visit_date = null;
      changes.visit_time = null;
      responseChanges.visitBranchId = "";
      responseChanges.visitBranchName = "";
      responseChanges.visitDate = "";
      responseChanges.visitTime = "";
    }
  }
  if (body.comment !== undefined) {
    changes.comment = body.comment.trim();
    responseChanges.comment = changes.comment;
  }
  try {
    if (!await updateContact(body.id, changes) && !await findContactById(body.id)) {
      return Response.json({ message: "Contact not found." }, { status: 404 });
    }
    if (notificationPayload) {
      const [branchNotification, customerMessage] = await Promise.allSettled([
        sendBranchVisitNotification(notificationPayload),
        sendContactMessage(customerMessagePayload),
      ]);
      const branchNotificationDelivered = branchNotification.status === "fulfilled";
      const customerMessageQueued = customerMessage.status === "fulfilled";
      if (!branchNotificationDelivered) console.error("Branch visit notification delivery failed:", branchNotification.reason);
      if (!customerMessageQueued) console.error("Customer SMS enqueue failed:", customerMessage.reason);
      if (!branchNotificationDelivered || !customerMessageQueued) {
        return Response.json({
          changes: responseChanges,
          notificationDelivered: false,
          branchNotificationDelivered,
          customerMessageQueued,
          message: `Status updated, but ${[
            !branchNotificationDelivered ? "the branch notification" : "",
            !customerMessageQueued ? "the customer SMS" : "",
          ].filter(Boolean).join(" and ")} could not be completed.`,
        });
      }
    }
    return Response.json({
      changes: responseChanges,
      notificationDelivered: notificationPayload ? true : undefined,
      branchNotificationDelivered: notificationPayload ? true : undefined,
      customerMessageQueued: notificationPayload ? true : undefined,
      message: notificationPayload ? "Status updated, branch notified, and customer SMS queued." : "Contact updated.",
    });
  } catch (error) {
    console.error("Unable to update contact:", error);
    return Response.json({ message: "Unable to save changes. Please try again." }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const admin = await authorizeAdminRequest(request);
    if (!canAccessContactStatus(admin, new URL(request.url).searchParams.get("status"))) {
      throw new AdminAccessError("You do not have access to this section.", 403);
    }
  } catch (error) { return adminApiError(error); }

  const { searchParams } = new URL(request.url);
  const { fromDate, toDate, businessType, status } = resolveContactFilters({
    allDates: searchParams.get("allDates") === "true",
    status: searchParams.get("status") || "",
    fromDate: searchParams.get("fromDate") || "",
    toDate: searchParams.get("toDate") || "",
    businessType: searchParams.get("businessType") || "",
  });

  if (status && !CONTACT_STATUS_OPTIONS.some(([value]) => value === status)) {
    return Response.json({ message: "Invalid status filter." }, { status: 400 });
  }

  if ((fromDate && !DATE_PATTERN.test(fromDate)) || (toDate && !DATE_PATTERN.test(toDate))) {
    return Response.json({ message: "Invalid date filter." }, { status: 400 });
  }
  if (businessType && !BUSINESS_TYPES.has(businessType)) {
    return Response.json({ message: "Invalid form type filter." }, { status: 400 });
  }
  if (fromDate && toDate && fromDate > toDate) {
    return Response.json({ message: "From date cannot be after to date." }, { status: 400 });
  }

  const all = searchParams.get("all") === "true";
  const page = Number(searchParams.get("page") || 1);
  const pageSize = Number(searchParams.get("pageSize") || 10);
  const search = (searchParams.get("search") || "").trim();
  if (!Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(pageSize) || pageSize < 1 || pageSize > 100 || search.length > 200) {
    return Response.json({ message: "Invalid contact pagination or search options." }, { status: 400 });
  }

  try {
    const [{ contacts, matchingTotal }, summary] = await Promise.all([
      getContactPage({ fromDate, toDate, businessType, status, search, page, pageSize, all }),
      getContactSummary({ fromDate, toDate, status }),
    ]);
    return Response.json({
      contacts,
      matchingTotal,
      page: all ? 1 : page,
      pageSize: all ? Math.max(contacts.length, 1) : pageSize,
      ...summary,
    });
  } catch (error) {
    console.error("Unable to load contacts:", error);
    return Response.json({ message: "Unable to load contacts." }, { status: 500 });
  }
}
