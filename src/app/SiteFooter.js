"use client";

import Link from "next/link";
import { SOCIAL_PROFILES } from "@/lib/site-seo.mjs";
import Brand from "./Brand";

export default function SiteFooter({ homePage = false }) {
  const home = homePage ? "" : "/";

  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand href="/" className="brand footer-wordmark" />
          <p>Transparent gold buying, pledged-gold assistance and convenient valuation services.</p>
          <nav className="footer-social" aria-label="Follow Aryan Gold Buyers">
            <h4>Follow Us</h4>
            {SOCIAL_PROFILES.map(({ label, url }) => (
              <a key={url} href={url}>{label}</a>
            ))}
          </nav>
        </div>
        <div>
          <h4>Services</h4>
          <Link prefetch={false} href="/services/sell-gold">Sell Gold</Link>
          <Link prefetch={false} href="/services/release-pledged-gold">Release Pledged Gold</Link>
          <Link prefetch={false} href="/services/doorstep-valuation">Doorstep Valuation</Link>
          <Link prefetch={false} href="/gold-rate-calculation">Gold Calculator</Link>
          <Link prefetch={false} href={`${home}#booking`}>Book Valuation</Link>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link prefetch={false} href="/gold-rate">Gold Rate</Link>
          <Link prefetch={false} href="/gold-rate/bengaluru">Bengaluru Gold Rate</Link>
          <Link prefetch={false} href="/gold-rate/chennai">Chennai Gold Rate</Link>
          <Link prefetch={false} href="/gold-rate/hosur">Hosur Gold Rate</Link>
          <Link prefetch={false} href="/documents">Required Documents</Link>
          <Link prefetch={false} href="/branches">Our Branches</Link>
          <Link prefetch={false} href="/sell-gold-bengaluru">Sell Gold in Bengaluru</Link>
          <Link prefetch={false} href="/sell-gold-chennai">Sell Gold in Chennai</Link>
          <Link prefetch={false} href="/sell-gold-hosur">Sell Gold in Hosur</Link>
          <Link prefetch={false} href="/how-it-works">How It Works</Link>
          <Link prefetch={false} href={`${home}#faq`}>FAQs</Link>
          <Link prefetch={false} href="/about-us">Our Story</Link>
          <Link prefetch={false} href="/blogs">Blog</Link>
          {homePage && <a href="/feed.xml">Subscribe via RSS</a>}
          <Link prefetch={false} href="/contact-us">Contact Us</Link>
        </div>
        <div>
          <h4>Important</h4>
          <Link prefetch={false} href="/privacy-policy">Privacy Policy</Link>
          <p className="footer-small">Rates shown online are indicative. Final value is confirmed after physical evaluation and applicable compliance checks.</p>
        </div>
      </div>
      <div className="container footer-bottom"><span>© <span id="year">{new Date().getFullYear()}</span> Aryan Gold. All rights reserved.</span></div>
    </footer>
  );
}
