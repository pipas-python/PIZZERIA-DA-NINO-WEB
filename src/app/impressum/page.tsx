import type { Metadata } from "next";
import { ImpressumClient } from "@/components/legal/ImpressumClient";
import { SiteShell } from "@/components/legal/SiteShell";

export const metadata: Metadata = {
  title: "Impressum (Art. 3 UWG) · Pizzeria da Nino Bern",
  description:
    "Rechtliche Angaben gemäss Schweizer UWG Art. 3: Pizzeria da Nino am Eigerplatz, Belpstrasse 65, 3007 Bern.",
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  return (
    <SiteShell>
      <div className="container">
        <ImpressumClient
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
