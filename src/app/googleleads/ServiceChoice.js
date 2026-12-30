"use client";

import Image from "next/image";
import styles from "./googleleads.module.css";

export default function ServiceChoice({ compact = false }) {
  function selectService(event) {
    const service = document.getElementById("google-lead-service");
    service.value = event.currentTarget.value;
    document.getElementById("lead-form").scrollIntoView({ block: "start", behavior: "smooth" });
    document.getElementById("google-lead-name").focus({ preventScroll: true });
  }

  return (
    <div className={styles.serviceChoice} aria-label="Choose a gold service">
      <button type="button" value="Sell Gold" onClick={selectService}>
        <strong>Sell Gold</strong>
        {!compact && <>
          <small>Get an offer for your old gold</small>
          <span className={styles.serviceThumb}>
            <span className={`${styles.processIllustration} ${styles.saleIllustration}`}>
              <Image src="/googleleads-sell-gold-process.webp" alt="Gold sale process: gold jewellery, valuation and payment" width={1086} height={362} sizes="(max-width: 720px) 90vw, 340px" loading="lazy" quality={75} />
            </span>
            <span className={styles.processLabels} aria-hidden="true"><b>Gold jewellery</b><b>Valuation</b><b>Payment</b></span>
          </span>
        </>}
        <span aria-hidden="true">↗</span>
      </button>
      <button type="button" value="Release Pledged Gold" onClick={selectService}>
        <strong>Release Pledged Gold</strong>
        {!compact && <>
          <small>Discuss your gold loan and release</small>
          <span className={styles.serviceThumb}>
            <span className={`${styles.processIllustration} ${styles.pledgeIllustration}`}>
              <Image src="/googleleads-pledged-gold-process.webp" alt="Illustration: loan cleared, Aryan Gold, balance to you" width={804} height={332} sizes="(max-width: 720px) 44vw, 280px" loading="lazy" quality={75} />
            </span>
            <span className={styles.processLabels} aria-hidden="true"><b>Loan cleared</b><b>Aryan Gold</b><b>Balance to you</b></span>
          </span>
        </>}
        <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
