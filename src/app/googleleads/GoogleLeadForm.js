"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { getContactAttribution } from "@/lib/contact-attribution.mjs";
import { GOOGLE_LEAD_TYPE } from "@/lib/contact-summary.mjs";
import { submitContactRequest } from "@/lib/submit-contact.mjs";
import styles from "./googleleads.module.css";
import SubmitLabel from "../SubmitLabel";
import ServiceChoice from "./ServiceChoice";

function keepTenDigits(event) {
  event.currentTarget.value = event.currentTarget.value.replace(/\D/g, "").slice(0, 10);
}

function keepNameCharacters(event) {
  event.currentTarget.value = event.currentTarget.value.replace(/[^\p{L}\s]/gu, "").slice(0, 255);
}

export default function GoogleLeadForm({ chennai = false }) {
  const lock = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  async function submitLead(event) {
    event.preventDefault();
    if (lock.current) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    lock.current = true;
    setSubmitting(true);
    setFeedback({ type: "", message: "" });

    try {
      const result = await submitContactRequest({
        ...getContactAttribution(),
        name: fields.name,
        mobile: fields.mobile,
        area: fields.area,
        services: fields.services,
        businessType: GOOGLE_LEAD_TYPE,
      });
      form.reset();
      setFeedback({ type: "success", message: result.message });
      // Load a new document so GTM page-load triggers run on the thank-you URL.
      window.location.replace("/thank-page");
    } catch (error) {
      setFeedback({ type: "error", message: error.message || "Unable to submit your request. Please try again." });
      lock.current = false;
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.formCard} id="lead-form" aria-labelledby="google-lead-form-title" aria-busy={submitting} onSubmit={submitLead} data-clarity-mask="true">
      <div className={styles.mobileServiceChoice}><ServiceChoice compact /></div>
      <div className={styles.formHeading}>
        <h2 id="google-lead-form-title">Get a free callback</h2>
        <p className={styles.intro}>Choose your service and share your details. We’ll help you plan the next step.</p>
      </div>

      <label className={styles.field} htmlFor="google-lead-name">
        <span>Full name</span>
        <input id="google-lead-name" name="name" autoComplete="name" placeholder="Enter your full name" minLength={2} maxLength={255} onInput={keepNameCharacters} required />
      </label>

      <label className={styles.field} htmlFor="google-lead-mobile">
        <span>Mobile number</span>
        <div className={styles.phoneField}><b aria-hidden="true">+91</b><input id="google-lead-mobile" name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" pattern="[0-9]{10}" minLength={10} maxLength={10} onInput={keepTenDigits} required /></div>
      </label>

      <label className={styles.field} htmlFor="google-lead-area">
        <span>Your area</span>
        <input id="google-lead-area" name="area" autoComplete="address-level3" placeholder={chennai ? "e.g. T. Nagar" : "e.g. Jayanagar"} maxLength={160} required />
      </label>

      <label className={styles.field} htmlFor="google-lead-service">
        <span>I want to</span>
        <select id="google-lead-service" name="services" defaultValue="" required>
          <option value="" disabled>Select a service</option>
          <option>Sell Gold</option>
          <option>Release Pledged Gold</option>
          {!chennai && <option value="Door Step Service">Doorstep Valuation</option>}
        </select>
      </label>

      <label className={styles.consent} htmlFor="google-lead-consent">
        <input id="google-lead-consent" type="checkbox" required />
        <span>I authorise Aryan Gold Buyers to contact me about this enquiry.</span>
      </label>

      <button className={styles.submit} type="submit" disabled={submitting || feedback.type === "success"}>
        <SubmitLabel loading={submitting}>Request My Free Callback</SubmitLabel>
        <span aria-hidden="true">→</span>
      </button>

      <div className={styles.status} role="status" aria-live="polite">
        {submitting ? "Please wait while we submit your enquiry…" : feedback.type === "success" ? "Enquiry received. Redirecting…" : "Free enquiry · No obligation to proceed"}
      </div>
      <Link className={styles.branchLink} href={chennai ? "/sell-gold-chennai" : "/branches"}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        <span>{chennai ? "Find a Chennai Branch" : "Find your nearest branch"}</span>
        <span aria-hidden="true">→</span>
      </Link>
      {chennai && <Link className={styles.branchLink} href="/branches/tamil-nadu/chennai/t-nagar">T. Nagar branch hours and directions <span aria-hidden="true">→</span></Link>}
      {feedback.type === "error" && <p className={`${styles.feedback} ${styles.error}`} role="alert">{feedback.message}</p>}
    </form>
  );
}
