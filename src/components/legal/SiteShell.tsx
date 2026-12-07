"use client";

import Link from "next/link";
import { DaNinoLogo } from "@/components/icons/DaNinoBrandIcons";
import { DICTIONARIES, type Locale, useLocale } from "@/lib/i18n";
import styles from "./SiteShell.module.css";

const LOCALES: Locale[] = ["de", "it", "fr", "en"];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useLocale();
  const dict = DICTIONARIES[locale];

  return (
    <div className={styles.commerceShell}>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Link href="/" className={styles.brandLink} aria-label={dict.header.brandAria}>
            <DaNinoLogo className={styles.logoSvg} />
          </Link>

          <div className={styles.navGroup}>
            <Link href="/#menu" className={styles.navPill}>
              {dict.header.nav.menu}
            </Link>
            <Link href="/#location" className={styles.navPill}>
              {dict.header.nav.location}
            </Link>
            <a href="tel:+41313711131" className={`${styles.navPill} ${styles.navPillAccent}`}>
              +41 31 371 11 31
            </a>

            <div className={styles.langSwitcher} role="group" aria-label={dict.header.langGroupAria}>
              {LOCALES.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={locale === code}
                  className={`${styles.langBtn} ${locale === code ? styles.langBtnActive : ""}`}
                  onClick={() => setLocale(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <span>{dict.reviewsSection.footerTagline}</span>
          <div className={styles.footerLinks}>
            <Link href="/">{dict.backToHome}</Link>
            <span>·</span>
            <Link href="/datenschutz">{dict.reviewsSection.privacyLabel}</Link>
            <span>·</span>
            <Link href="/impressum">{dict.reviewsSection.imprintLabel}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
