"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import ProjectCard from "./ProjectCard";

const FILTERS = [
  { id: "all", label: "সব প্রজেক্ট" },
  { id: "ongoing", label: "চলমান" },
  { id: "completed", label: "সম্পন্ন" },
  { id: "planned", label: "পরিকল্পিত" },
] as const;

export default function ProjectsDirectory() {
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState<string>("");

  const q = search.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    const matchStatus = filter === "all" || p.status === filter;
    const matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  return (
    <section className="py-12 sm:py-16 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full text-sm font-bold border transition ${
                  filter === f.id
                    ? "bg-navy text-white border-navy shadow-sm"
                    : "bg-white text-muted border-line hover:text-navy hover:border-navy/30"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="প্রজেক্ট বা এলাকা খুঁজুন..."
              className="w-full rounded-full border border-line bg-white pl-10 pr-4 py-2.5 min-h-[44px] text-base sm:text-sm text-navy focus:outline-none focus:border-navy shadow-sm"
            />
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-line p-10 text-center text-muted text-sm shadow-sm">
            এই ফিল্টারে কোনো প্রজেক্ট পাওয়া যায়নি।
          </div>
        )}
      </div>
    </section>
  );
}
