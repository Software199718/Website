"use client";

import Link from "next/link";

export default function PledgedGoldChecklist() {
  return <section id="pledged-gold-steps" aria-labelledby="pledged-gold-steps-title">
    <h2 id="pledged-gold-steps-title">How to release pledged gold from a bank or NBFC</h2>
    <p>Ask your lender for the current amount needed to close the loan, the documents they require and where to collect your jewellery. The lender confirms the release procedure and timing.</p>
    <ol>
      <li>Confirm the outstanding amount, including any interest or charges, and how long the quote is valid.</li>
      <li>Settle the loan through the lender’s approved payment process. If you need assistance, check eligibility and get the terms before committing.</li>
      <li>Get the closure receipt and follow the lender’s instructions to collect and check your jewellery.</li>
    </ol>
    <p>For an Aryan Gold Buyers consultation, see our <Link href="/documents#release-pledged-gold">pledged-gold document checklist</Link>.</p>
  </section>;
}
