import type { Metadata } from "next";
import { StatusPanel } from "@/components/legal/StatusPanel";

export const metadata: Metadata = {
  title: "404 · Seite nicht gefunden · Pizzeria da Nino",
  robots: { index: false },
};

export default function NotFound() {
  return <StatusPanel kind="notFound" />;
}
