"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DICTIONARIES, useLocale } from "@/lib/i18n";
import styles from "./LocationSection.module.css";

gsap.registerPlugin(ScrollTrigger);

const PEAK_HEIGHTS = [8, 12, 18, 34, 78, 64, 26, 38, 88, 96, 68, 32];
const MAP_CONSENT_KEY = "danino_gmaps_consent_v1";

// Mon–Sat 11:30–14:30 & 17:30–22:30, Sunday closed (Europe/Zurich)
const SHIFTS: Array<[number, number]> = [
  [11 * 60 + 30, 14 * 60 + 30],
  [17 * 60 + 30, 22 * 60 + 30],
];

const LIVE_STATUS_TEXT = {
  de: { closed: "Geschlossen", closes: "Schliesst um", opens: "Öffnet um", tomorrow: "Öffnet morgen um 11:30 Uhr", monday: "Öffnet Montag um 11:30 Uhr" },
  it: { closed: "Chiuso", closes: "Chiude alle", opens: "Apre alle", tomorrow: "Apre domani alle 11:30", monday: "Apre lunedì alle 11:30" },
  fr: { closed: "Fermé", closes: "Ferme à", opens: "Ouvre à", tomorrow: "Ouvre demain à 11:30", monday: "Ouvre lundi à 11:30" },
  en: { closed: "Closed", closes: "Closes at", opens: "Opens at", tomorrow: "Opens tomorrow at 11:30", monday: "Opens Monday at 11:30" },
} as const;

function fmt(min: number) {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

function getZurichOpenState(now: Date): { open: boolean; detail: "closes" | "opens" | "tomorrow" | "monday"; time?: string } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Zurich",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const minutes = hour * 60 + minute;
  const isSunday = weekday === "Sun";
  if (!isSunday) {
    for (const [start, end] of SHIFTS) {
      if (minutes >= start && minutes < end) return { open: true, detail: "closes", time: fmt(end) };
    }
    const next = SHIFTS.find(([start]) => minutes < start);
    if (next) return { open: false, detail: "opens", time: fmt(next[0]) };
    return { open: false, detail: weekday === "Sat" ? "monday" : "tomorrow" };
  }
  return { open: false, detail: "monday" };
}

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapViewportRef = useRef<HTMLDivElement>(null);
  const [locale] = useLocale();
  const dict = DICTIONARIES[locale];
  const t = dict.locationSection;
  const tMapConsent = dict.mapConsent;
  const [mapTouchActive, setMapTouchActive] = useState(false);
  const [mapConsented, setMapConsented] = useState(false);
  const [openState, setOpenState] = useState<ReturnType<typeof getZurichOpenState> | null>(null);

  useEffect(() => {
    const update = () => setOpenState(getZurichOpenState(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);
  const live = LIVE_STATUS_TEXT[locale];

  const satelliteEmbedUrl = `https://www.google.com/maps/embed?origin=mfe&pb=!1m4!2m1!1sPizzeria+da+Nino,+Belpstrasse+65,+3007+Bern!5e1!6i18!3m1!1s${locale}!5m1!1s${locale}`;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (window.sessionStorage.getItem(MAP_CONSENT_KEY) === "1") {
          setMapConsented(true);
        }
      } catch {
        // ignore storage restrictions
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function handleConsentMap() {
    setMapConsented(true);
    try {
      window.sessionStorage.setItem(MAP_CONSENT_KEY, "1");
    } catch {
      // ignore storage restrictions
    }
    window.requestAnimationFrame(() => {
      mapViewportRef.current?.focus();
    });
  }

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-loc-reveal]", section);
      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="location"
      ref={sectionRef}
      data-palette="dark"
      className={styles.section}
      aria-labelledby="location-heading"
    >
      <div className={`container ${styles.grid}`}>
        {/* ── Left Column: Address, Hours, Price & Direct Actions ── */}
        <div className={styles.infoCol}>
          <span data-loc-reveal className={styles.eyebrow}>
            {t.eyebrow}
          </span>

          <h2 id="location-heading" data-loc-reveal className={styles.title}>
            {t.title}
          </h2>

          <div data-loc-reveal className={styles.statusRow}>
            <span
              className={styles.statusDot}
              aria-hidden="true"
              style={openState && !openState.open ? { background: "#ef4444", boxShadow: "0 0 10px rgba(239, 68, 68, 0.7)" } : undefined}
            />
            <strong className={styles.statusOpen} role="status">
              {openState && !openState.open ? live.closed : t.statusOpen}
            </strong>
            <span className={styles.statusSep}>·</span>
            <span className={styles.statusCloses}>
              {!openState
                ? t.closesAt
                : openState.detail === "closes"
                  ? `${live.closes} ${openState.time}`
                  : openState.detail === "opens"
                    ? `${live.opens} ${openState.time}`
                    : openState.detail === "tomorrow"
                      ? live.tomorrow
                      : live.monday}
            </span>
          </div>

          <ul data-loc-reveal className={styles.servicesRow} aria-label={t.servicesAria}>
            {t.services.map((srv) => (
              <li key={srv} className={styles.servicePill}>
                {srv}
              </li>
            ))}
          </ul>

          <div data-loc-reveal className={styles.detailsGrid}>
            <div className={styles.detailBlock}>
              <span className={styles.detailLabel}>{t.addressLabel}</span>
              <p className={styles.detailPrimary}>
                {t.addressStreet}, {t.addressCity}
              </p>
              <span className={styles.detailSub}>{t.plusCode}</span>
            </div>

            <div className={styles.detailBlock}>
              <span className={styles.detailLabel}>{t.hoursLabel}</span>
              <p className={styles.detailPrimary}>{t.hoursDays}</p>
              <span className={styles.detailSub}>{t.hoursTime}</span>
            </div>

            <div className={styles.detailBlock}>
              <span className={styles.detailLabel}>{t.priceLabel}</span>
              <p className={styles.detailPrimary}>{t.priceValue}</p>
              <span className={styles.detailSub}>{t.priceReported}</span>
            </div>
          </div>

          <div data-loc-reveal className={styles.actionsRow}>
            <a
              id="location-directions-btn"
              href="https://maps.app.goo.gl/Jo1shiBUqdx8UY939"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
            >
              <span>{t.directionsCta}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              id="location-phone-btn"
              href="tel:+41313711131"
              className={styles.secondaryBtn}
            >
              {t.callCta}
            </a>
          </div>
        </div>

        {/* ── Right Column: Live Google Maps Satellite View + Peak Hours ── */}
        <div data-loc-reveal className={styles.visualCol}>
          <div className={styles.mapCard} data-lenis-prevent>
            <div ref={mapViewportRef} tabIndex={-1} className={styles.mapViewport}>
              <span className={styles.satelliteBadge}>{t.mapSatelliteBadge}</span>

              {mapConsented ? (
                <>
                  <iframe
                    key={locale}
                    id="danino-satellite-map"
                    src={satelliteEmbedUrl}
                    title={t.mapIframeTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className={`${styles.mapIframe} ${
                      mapTouchActive ? styles.mapIframeTouchUnlocked : ""
                    }`}
                  />

                  {/* Mobile touch scroll guard: prevents getting stuck inside the map while scrolling vertically */}
                  {!mapTouchActive ? (
                    <button
                      id="map-touch-unlock-btn"
                      type="button"
                      className={styles.mobileMapShield}
                      onClick={() => setMapTouchActive(true)}
                    >
                      <span className={styles.mobileMapPill}>{t.mapUnlockTouch}</span>
                    </button>
                  ) : (
                    <button
                      id="map-touch-lock-btn"
                      type="button"
                      className={styles.mobileMapLockBtn}
                      onClick={() => setMapTouchActive(false)}
                    >
                      {t.mapLockTouch} <span aria-hidden="true">✕</span>
                    </button>
                  )}
                </>
              ) : (
                <div className={styles.mapConsentOverlay}>
                  <span className={styles.consentBadge}>{tMapConsent.badge}</span>
                  <strong className={styles.consentTitle}>{tMapConsent.title}</strong>
                  <p className={styles.consentBody}>{tMapConsent.body}</p>
                  <div className={styles.consentActions}>
                    <button
                      id="map-consent-accept-btn"
                      type="button"
                      className={styles.consentAcceptBtn}
                      onClick={handleConsentMap}
                    >
                      {tMapConsent.acceptBtn}
                    </button>
                    <Link href="/datenschutz" className={styles.consentPrivacyLink}>
                      {tMapConsent.privacyLink}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.mapOverlayBar}>
              <div>
                <strong className={styles.mapPinTitle}>Pizzeria da Nino</strong>
                <span className={styles.mapPinSub}>
                  {t.addressStreet} · {t.plusCode}
                </span>
              </div>
              <a
                id="location-open-gmaps-link"
                href="https://maps.app.goo.gl/Jo1shiBUqdx8UY939"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapOpenArrow}
              >
                {t.mapOpenExternal}
              </a>
            </div>
          </div>

          <div className={styles.peakCard}>
            <div className={styles.peakHeader}>
              <strong className={styles.peakTitle}>{t.peakTitle}</strong>
              <span className={styles.peakLive}>{t.peakLive}</span>
            </div>

            <div className={styles.peakChart} aria-hidden="true">
              {PEAK_HEIGHTS.map((h, idx) => (
                <div key={idx} className={styles.peakBarTrack}>
                  <span
                    className={`${styles.peakBarFill} ${
                      idx === 8 ? styles.peakBarActive : ""
                    }`}
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>

            <div className={styles.peakTicksRow} aria-hidden="true">
              {t.peakTicks.map((tick) => (
                <span key={tick} className={styles.peakTick}>
                  {tick}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
