"use client";

import { type Locale, useLocale } from "@/lib/i18n";
import styles from "./WhatsAppFloat.module.css";

const WHATSAPP_COPY: Record<Locale, { ariaLabel: string; message: string }> = {
  de: {
    ariaLabel: "WhatsApp · Pizzeria da Nino kontaktieren",
    message:
      "Grüezi Pizzeria da Nino, ich habe eine Frage zu einer Tischreservation oder Take-Away.",
  },
  it: {
    ariaLabel: "WhatsApp · Contatta Pizzeria da Nino",
    message:
      "Buongiorno Pizzeria da Nino, avrei una domanda su una prenotazione o Take-Away.",
  },
  fr: {
    ariaLabel: "WhatsApp · Contacter Pizzeria da Nino",
    message:
      "Bonjour Pizzeria da Nino, j'ai une question concernant une réservation ou à emporter.",
  },
  en: {
    ariaLabel: "WhatsApp · Contact Pizzeria da Nino",
    message:
      "Hello Pizzeria da Nino, I have a question about a table reservation or Take-Away.",
  },
};

export function WhatsAppFloat() {
  const [locale] = useLocale();
  const copy = WHATSAPP_COPY[locale];
  const href = `https://wa.me/41313711131?text=${encodeURIComponent(copy.message)}`;

  return (
    <a
      id="floating-whatsapp-btn"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.ariaLabel}
      title={copy.ariaLabel}
      className={styles.whatsappBtn}
    >
      <svg
        viewBox="0 0 24 24"
        className={styles.icon}
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M12.031 2C6.51 2 2.02 6.486 2.02 12c0 1.766.462 3.49 1.34 5.012L2 22l5.127-1.342A9.96 9.96 0 0 0 12.031 22C17.55 22 22.04 17.514 22.04 12S17.55 2 12.031 2Zm5.84 14.132c-.246.692-1.434 1.324-1.99 1.404-.508.074-1.168.105-1.884-.12-.435-.137-.993-.322-1.71-.63-3.01-1.298-4.976-4.33-5.126-4.53-.15-.2-1.224-1.628-1.224-3.106 0-1.478.774-2.204 1.049-2.505.274-.3.599-.375.798-.375.2 0 .399.002.574.01.184.009.431-.07.674.514.25.6.85 2.075.924 2.225.075.15.125.325.025.525-.1.2-.15.325-.3.5-.15.175-.315.39-.45.525-.15.15-.306.312-.131.612.175.3.778 1.283 1.67 2.078 1.148 1.023 2.116 1.34 2.416 1.49.3.15.475.125.65-.075.175-.2.75-.875.95-1.175.2-.3.4-.25.674-.15.275.1 1.748.825 2.048.975.3.15.499.225.574.35.075.125.075.724-.17 1.416Z"
        />
      </svg>
    </a>
  );
}
