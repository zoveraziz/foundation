"use client";

import { CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function Toast() {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div
      id="toast"
      className="fixed bottom-5 right-5 z-[100] flex items-center gap-2.5 rounded-xl bg-emeraldDark px-4 py-3 text-sm font-medium text-white shadow-xl border border-white/10 fade-in"
      role="status"
      aria-live="polite"
    >
      <CheckCircle2 className="w-4 h-4 text-[#E3BE76] shrink-0" />
      <span>{toastMessage}</span>
    </div>
  );
}
