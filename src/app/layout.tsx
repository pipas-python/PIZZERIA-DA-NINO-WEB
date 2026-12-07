import type { Metadata, Viewport } from "next";
import { DaNinoSvgSprite } from "@/components/icons/DaNinoBrandIcons";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { getPublicSiteUrl } from "@/lib/site-url";
import "./fonts.css";
import "./globals.css";

function resolveMetadataBase() {
  try {
    return new URL(getPublicSiteUrl());
  } catch {
    return new URL("https://www.pizzeriadanino.ch");
  }
}

export const viewport: Viewport = {
  themeColor: "#E41F13",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: "Pizzeria da Nino · Belpstrasse 65, 3007 Bern | Pizza & Take Away",
  description:
    "Pizzeria da Nino am Eigerplatz (Belpstrasse 65, 3007 Bern). ★ 4,8 (1.649 Rezensionen) · Fr. 20–30 · Speisen vor Ort & Take Away. Mo–Sa 11:30–14:30 & 17:30–22:30.",
  openGraph: {
    type: "website",
    locale: "de_CH",
    url: "/",
    siteName: "Pizzeria da Nino Bern",
    title: "Pizzeria da Nino · Belpstrasse 65, 3007 Bern",
    description:
      "Handwerkliche Steinofen-Pizze, offizielle Speisekarte in CHF, Location an der Belpstrasse 65 und ★ 4,8 (1.649 Rezensionen).",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pizzeria da Nino · Belpstrasse 65, 3007 Bern",
    description: "Pizzeria da Nino · ★ 4,8 (1.649) · Fr. 20–30 · +41 31 371 11 31.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>
        <a id="skip-to-main" href="#main-content" className="skip-link">
          Zum Hauptinhalt springen
        </a>
        <DaNinoSvgSprite />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
