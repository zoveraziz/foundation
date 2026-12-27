"use client";

import { useState } from "react";
import { TIMELINE_ITEMS } from "@/lib/data";

const ERAS = [
  { id: "all", label: "সব সময়কাল" },
  { id: "2006-2010", label: "২০০৬–২০১০" },
  { id: "2011-2015", label: "২০১১–২০১৫" },
  { id: "2016-2020", label: "২০১৬–২০২০" },
  { id: "2021-2026", label: "২০২১–২০২৬" },
] as const;

export default function ArchiveClient() {
  const [activeEra, setActiveEra] = useState<string>("all");

  const items =
    activeEra === "all"
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((x) => x.era === activeEra);

  return (
    <section className="py-12 sm:py-16 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap gap-2">
          {ERAS.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => setActiveEra(e.id)}
              className={`px-4 py-2 rounded-full text-sm font-bold border transition ${
                activeEra === e.id
                  ? "bg-navy text-white border-navy shadow-sm"
                  : "bg-white text-muted border-line hover:text-navy hover:border-navy/30"
              }`}
            >
              {e.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((t) => (
            <div
              key={`${t.era}-${t.year}`}
              className="bg-white rounded-2xl border border-line border-l-4 border-l-amber p-6 space-y-3 shadow-sm fade-in"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-sm px-3 py-1 rounded-full bg-navy text-white">
                  {t.year}
                </span>
                <span className="text-xs font-bold text-teal tabular">
                  {t.budget}
                </span>
              </div>
              <h3 className="text-lg font-bold text-navy">{t.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
