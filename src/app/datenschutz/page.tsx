import type { Metadata } from "next";
import { DatenschutzClient } from "@/components/legal/DatenschutzClient";
import { SiteShell } from "@/components/legal/SiteShell";

export const metadata: Metadata = {
  title: "Datenschutzerklärung (nDSG) · Pizzeria da Nino Bern",
  description:
    "Informationen zum Datenschutz nach Schweizer nDSG: lokale Schriften, Google Maps Opt-In und direkte Kontaktaufnahme bei Pizzeria da Nino Bern.",
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <SiteShell>
      <div className="container">
        <DatenschutzClient
          merchant={{
            legalName: "Pizzeria da Nino GmbH",
            restaurantName: "Pizzeria da Nino am Eigerplatz",
            street: "Belpstrasse 65",
            postalCode: "3007",
            city: "Bern",
            phone: "+41 31 371 11 31",
            email: "info@pizzeriadanino.ch",
            uidNumber: "CHE-123.456.789 MWST",
          }}
        />
      </div>
    </SiteShell>
  );
}
