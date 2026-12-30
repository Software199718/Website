import Link from "next/link";
import Brand from "./Brand";
import styles from "./error-pages.module.css";

export default function ErrorScene({ kind, onRetry }) {
  const missing = kind === "not-found";
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Brand />
          <nav className={styles.nav} aria-label="Helpful links">
            <Link href="/">Home</Link><Link href="/branches">Branches</Link>
            <Link href="/gold-rate">Gold Rate</Link><Link href="/contact-us">Contact Us</Link>
          </nav>
          <a className={styles.headerAction} href="tel:+919117125555">Call 9117125555</a>
        </div>
      </header>
      <main className={styles.main} id="main-content">
        <section className={styles.content} aria-labelledby="error-title">
          <span className={styles.eyebrow}>ARYAN GOLD BUYERS <span aria-hidden="true">◆</span> {missing ? "PAGE NOT FOUND" : "TEMPORARY ISSUE"}</span>
          <p className={styles.code} aria-hidden="true">{missing ? "404" : "500"}</p>
          <h1 id="error-title">{missing ? "This page is out of sight." : "We’ll be right back."}</h1>
          <p className={styles.description}>{missing ? "The address may have changed, or the page may no longer be available. Let’s get you back to what you need." : "Something interrupted this page. Please try again in a moment, or continue exploring Aryan Gold Buyers."}</p>
          <div className={styles.actions}>
            {onRetry ? <button className={styles.primary} type="button" onClick={onRetry}>Try again <span aria-hidden="true">↗</span></button> : <Link className={styles.primary} href="/">Back to home <span aria-hidden="true">↗</span></Link>}
            {onRetry ? <Link className={styles.secondary} href="/">Back to home</Link> : <Link className={styles.secondary} href="/branches#branch-map">Find a branch</Link>}
          </div>
          {missing && <form action="/blogs" className={styles.search}>
            <label htmlFor="error-search">Looking for gold selling guidance?</label>
            <div className={styles.searchControl}><input id="error-search" name="q" type="search" placeholder="Search our journal" required /><button type="submit">Search</button></div>
          </form>}
        </section>
        <div className={styles.decoration} aria-hidden="true"><span /><span /><span /></div>
      </main>
      <footer className={styles.footer}>
        <p>Trusted gold buying, with clarity at every step.</p>
        <div><Link href="/services">Explore services</Link><Link href="/contact-us">Contact us</Link></div>
      </footer>
    </div>
  );
}
