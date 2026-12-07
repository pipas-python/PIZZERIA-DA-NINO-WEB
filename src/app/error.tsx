"use client";

import { useEffect } from "react";
import { StatusPanel } from "@/components/legal/StatusPanel";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App error", error.digest ?? "");
  }, [error]);

  return <StatusPanel kind="error" onRetry={reset} />;
}
