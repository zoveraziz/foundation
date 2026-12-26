"use client";

import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { PROJECTS } from "@/lib/data";
import type { Lang, ViewMode } from "@/lib/types";

interface AppContextValue {
  lang: Lang;
  toggleLang: () => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  toggleViewMode: () => void;
  selectedAppealProjectId: string;
  setSelectedAppealProjectId: (id: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  copyText: (text: string, msg: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("bn");
  const [viewMode, setViewMode] = useState<ViewMode>("public");
  const [selectedAppealProjectId, setSelectedAppealProjectId] = useState<string>(
    PROJECTS[0].id
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "bn" ? "en" : "bn"));
  }, []);

  const toggleViewMode = useCallback(() => {
    setViewMode((prev) => (prev === "public" ? "admin" : "public"));
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  const fallbackCopy = useCallback(
    (text: string, msg: string) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(msg);
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
    },
    [showToast]
  );

  const copyText = useCallback(
    (text: string, msg: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(msg))
          .catch(() => fallbackCopy(text, msg));
      } else {
        fallbackCopy(text, msg);
      }
    },
    [fallbackCopy, showToast]
  );

  return (
    <AppContext.Provider
      value={{
        lang,
        toggleLang,
        viewMode,
        setViewMode,
        toggleViewMode,
        selectedAppealProjectId,
        setSelectedAppealProjectId,
        toastMessage,
        showToast,
        copyText,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
