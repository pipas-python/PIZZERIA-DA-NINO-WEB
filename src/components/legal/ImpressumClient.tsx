"use client";

import styles from "@/components/legal/LegalPage.module.css";
import { useLocale } from "@/lib/i18n";

export interface LegalMerchantInfo {
  legalName: string;
  restaurantName: string;
  street: string;
  postalCode: string;
  city: string;
  phone: string;
  email: string;
  uidNumber: string;
}

const COPY = {
  de: {
    eyebrow: "RECHTLICHE HINWEISE · ART. 3 UWG",
    title: "Impressum",
    companyHeading: "Betreiber & Kontaktadresse",
    uidHeading: "Unternehmens-Identifikation",
    uidNote: "UID-Nummer (Vor Live-Schaltung mit dem Handelsregister-Eintrag abgleichen):",
    liabilityHeading: "Haftungsausschluss & Urheberrecht",
    liabilityBody:
      "Alle Angaben auf dieser Website werden sorgfältig geprüft. Für Richtigkeit, Vollständigkeit und Aktualität übernehmen wir jedoch keine Gewähr. Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Schriften und Fotos gehören ausschliesslich dem Betreiber oder den speziell genannten Rechtsinhabern.",
  },
  it: {
    eyebrow: "INFORMAZIONI LEGALI · ART. 3 LCSI (UWG)",
    title: "Note legali (Impressum)",
    companyHeading: "Gestore e indirizzo di contatto",
    uidHeading: "Identificazione dell'impresa",
    uidNote: "Numero IDI/UID (da verificare con il registro di commercio prima del lancio):",
    liabilityHeading: "Esclusione di responsabilità & diritti d'autore",
    liabilityBody:
      "Tutti i contenuti sono verificati con cura, senza tuttavia assumere garanzie di completezza o attualità. I diritti d'autore su testi, immagini e font appartengono al gestore o ai rispettivi titolari.",
  },
  fr: {
    eyebrow: "MENTIONS LÉGALES · ART. 3 LCD (UWG)",
    title: "Impressum",
    companyHeading: "Exploitant & adresse de contact",
    uidHeading: "Identification de l'entreprise",
    uidNote: "Numéro IDE/UID (à vérifier au registre du commerce avant mise en ligne) :",
    liabilityHeading: "Exclusion de responsabilité & droits d'auteur",
    liabilityBody:
      "Les informations publiées sont vérifiées avec soin sans garantie d'exactitude ou d'exhaustivité. Les droits d'auteur sur les contenus, images et polices appartiennent à l'exploitant ou aux ayants droit mentionnés.",
  },
  en: {
    eyebrow: "LEGAL NOTICE · ART. 3 SWISS UWG",
    title: "Impressum / Legal Notice",
    companyHeading: "Operator & Contact Address",
    uidHeading: "Business Identification",
    uidNote: "Swiss UID number (to be verified with the commercial register before launch):",
    liabilityHeading: "Liability & Copyright",
    liabilityBody:
      "All contents are maintained with care; however, no warranty is assumed for completeness or accuracy. Copyright and all intellectual property rights on content, imagery, and fonts belong exclusively to the operator or stated rightsholders.",
  },
} as const;

const COUNTRY_LABELS = {
  de: "Schweiz",
  it: "Svizzera",
  fr: "Suisse",
  en: "Switzerland",
} as const;

const PHONE_LABELS = {
  de: "Tel:",
  it: "Tel:",
  fr: "Tél. :",
  en: "Phone:",
} as const;

export function ImpressumClient({ merchant }: { merchant: LegalMerchantInfo }) {
  const [locale] = useLocale();
  const c = COPY[locale];

  return (
    <div className={styles.pageWrap} style={{ maxWidth: 780 }}>
      <div className={`${styles.card} ${styles.cardAccentTop}`}>
        <span className={styles.eyebrow}>{c.eyebrow}</span>
        <h1 className={styles.title}>{c.title}</h1>

        <section className={styles.legalSection}>
          <h2>{c.companyHeading}</h2>
          <p>
            <strong>{merchant.legalName}</strong> ({merchant.restaurantName})
            <br />
            {merchant.street}
            <br />
            {merchant.postalCode} {merchant.city}, {COUNTRY_LABELS[locale]}
          </p>
          <p>
            {PHONE_LABELS[locale]} {merchant.phone}
            <br />
            E-Mail: {merchant.email}
          </p>
        </section>

        <section className={styles.legalSection}>
          <h2>{c.uidHeading}</h2>
          <p>
            {c.uidNote} <strong>{merchant.uidNumber}</strong>
          </p>
        </section>

        <section className={styles.legalSection}>
          <h2>{c.liabilityHeading}</h2>
          <p>{c.liabilityBody}</p>
        </section>
      </div>
    </div>
  );
}
