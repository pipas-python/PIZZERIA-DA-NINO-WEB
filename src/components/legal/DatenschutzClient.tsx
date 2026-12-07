"use client";

import styles from "@/components/legal/LegalPage.module.css";
import type { LegalMerchantInfo } from "@/components/legal/ImpressumClient";
import { useLocale } from "@/lib/i18n";

const COPY = {
  de: {
    eyebrow: "DATENSCHUTZ · SCHWEIZER nDSG",
    title: "Datenschutzerklärung",
    intro:
      "Wir schützen Ihre Privatsphäre strikt nach dem revidierten Schweizer Datenschutzgesetz (nDSG). Diese Website ist eine reine Informations- und Speisekarten-Website ohne Benutzerkonten, Tracking-Cookies oder Online-Zahlungsverarbeitung.",
    sections: [
      {
        heading: "1. Verantwortliche Stelle & Hosting",
        body: "Diese Website wird über einen datenschutzkonformen Hosting-Anbieter ausgeliefert. Es werden ausschliesslich technisch notwendige Server-Protokolle zur Stabilität und Sicherheit verarbeitet.",
      },
      {
        heading: "2. Keine Tracking-Cookies & lokale Spracheinstellung",
        body: "Wir setzen keine Werbe-, Analyse- oder Drittanbieter-Tracking-Cookies ein. Ihre gewählte Sprache (DE/IT/FR/EN) sowie Ihre optionale Karten-Einwilligung werden ausschliesslich lokal in Ihrem Browser gespeichert.",
      },
      {
        heading: "3. Lokale Schriften & Google Maps Opt-In",
        body: "Die Schriftart «Catalog» wird ausschliesslich lokal ausgeliefert – es erfolgen keine Anfragen an Google Fonts. Die interaktive Google-Satellitenkarte wird erst nach Ihrer ausdrücklichen Einwilligung geladen.",
      },
      {
        heading: "4. Direkte Kontaktaufnahme (Telefon & WhatsApp)",
        body: "Wenn Sie uns telefonisch oder über den freiwilligen WhatsApp-Link kontaktieren, werden Ihre Angaben ausschliesslich zur Bearbeitung Ihrer Anfrage verwendet.",
      },
    ],
  },
  it: {
    eyebrow: "PROTEZIONE DEI DATI · LPD SVIZZERA (nDSG)",
    title: "Informativa sulla privacy",
    intro:
      "Tuteliamo la tua privacy in conformità alla Legge federale sulla protezione dei dati (LPD / nDSG). Questo sito è una vetrina informativa del ristorante e del menu, senza account utente, cookie di tracciamento né pagamenti online.",
    sections: [
      {
        heading: "1. Titolare e Hosting",
        body: "Il sito è erogato tramite hosting conforme a LPD/GDPR. Vengono trattati solo i log tecnici strettamente necessari alla sicurezza e alla disponibilità.",
      },
      {
        heading: "2. Nessun cookie di tracciamento",
        body: "Non utilizziamo cookie pubblicitari o di analisi di terze parti. La lingua selezionata (DE/IT/FR/EN) e l'eventuale consenso per la mappa restano salvati localmente nel tuo browser.",
      },
      {
        heading: "3. Font locali e consenso Google Maps",
        body: "I caratteri «Catalog» sono ospitati localmente senza richieste a Google Fonts. La mappa satellitare Google viene caricata solo dopo il tuo consenso esplicito.",
      },
      {
        heading: "4. Contatto diretto (Telefono & WhatsApp)",
        body: "I dati condivisi volontariamente via telefono o WhatsApp sono utilizzati unicamente per rispondere alla tua richiesta.",
      },
    ],
  },
  fr: {
    eyebrow: "PROTECTION DES DONNÉES · nLPD SUISSE (nDSG)",
    title: "Politique de confidentialité",
    intro:
      "Nous protégeons votre vie privée conformément à la loi fédérale sur la protection des données (nLPD / nDSG). Ce site vitrine présente notre restaurant et notre carte sans compte utilisateur, sans cookies publicitaires et sans paiement en ligne.",
    sections: [
      {
        heading: "1. Responsable & Hébergement",
        body: "Ce site est hébergé sur une infrastructure conforme à la nLPD. Seuls les journaux techniques nécessaires à la sécurité et à la stabilité sont traités.",
      },
      {
        heading: "2. Aucun cookie de suivi",
        body: "Nous n'utilisons aucun cookie publicitaire ni outil de pistage tiers. Votre préférence de langue (DE/IT/FR/EN) et votre choix pour la carte restent stockés localement dans votre navigateur.",
      },
      {
        heading: "3. Polices locales & Google Maps sur consentement",
        body: "La police «Catalog» est hébergée localement (aucun appel à Google Fonts). La carte satellite Google n'est chargée qu'après votre consentement explicite.",
      },
      {
        heading: "4. Contact direct (Téléphone & WhatsApp)",
        body: "Les informations transmises volontairement par téléphone ou WhatsApp sont utilisées exclusivement pour traiter votre demande.",
      },
    ],
  },
  en: {
    eyebrow: "PRIVACY POLICY · SWISS FADP (nDSG)",
    title: "Privacy Policy (Datenschutz)",
    intro:
      "We protect your privacy strictly in accordance with the Swiss Federal Act on Data Protection (FADP / nDSG). This website is a pure informational storefront and digital menu without user accounts, tracking cookies, or online payment processing.",
    sections: [
      {
        heading: "1. Data Controller & Hosting",
        body: "This static storefront is served via privacy-compliant web hosting. Only standard technical server logs required for security and uptime are processed.",
      },
      {
        heading: "2. Zero Tracking Cookies",
        body: "We do not use advertising or third-party analytics cookies. Your language selection (DE/IT/FR/EN) and optional map consent are stored exclusively in your browser.",
      },
      {
        heading: "3. Local Fonts & Google Maps Opt-In",
        body: "The Catalog typeface is self-hosted locally — no requests are sent to Google Fonts. The embedded Google Maps satellite view loads only after your explicit consent.",
      },
      {
        heading: "4. Direct Contact (Phone & WhatsApp)",
        body: "When you contact us voluntarily by phone or via WhatsApp, your details are used solely to respond to your inquiry.",
      },
    ],
  },
} as const;

export function DatenschutzClient({ merchant }: { merchant: LegalMerchantInfo }) {
  const [locale] = useLocale();
  const c = COPY[locale];

  return (
    <div className={styles.pageWrap} style={{ maxWidth: 780 }}>
      <div className={`${styles.card} ${styles.cardAccentTop}`}>
        <span className={styles.eyebrow}>{c.eyebrow}</span>
        <h1 className={styles.title}>{c.title}</h1>
        <p className={styles.subtitle}>{c.intro}</p>

        {c.sections.map((section) => (
          <section key={section.heading} className={styles.legalSection}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        <p className={styles.subtitle} style={{ fontSize: "0.85rem" }}>
          <strong>{merchant.legalName}</strong> · {merchant.street}, {merchant.postalCode}{" "}
          {merchant.city} · {merchant.email} · {merchant.phone}
        </p>
      </div>
    </div>
  );
}
