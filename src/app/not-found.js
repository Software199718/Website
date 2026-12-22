"use client";

import Link from "next/link";
export default function NotFound() {
 return <main className="aryan-home information-page"><section className="section"><div className="container">
  <h1>We could not find that page</h1><p>Find your nearest gold buyer or search the journal for gold selling and valuation guidance.</p>
  <form action="/blogs"><label htmlFor="search">Search the journal</label><input id="search" name="q" type="search" required /><button type="submit">Search</button></form>
  <p><Link href="/branch-locator">Find a branch</Link> · <Link href="/gold-rate">Check gold rates</Link> · <a href="tel:+919117125555">Call 9117125555</a> · <Link href="/">Home</Link></p>
 </div></section></main>;
}
