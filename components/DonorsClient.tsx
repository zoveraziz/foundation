"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Chart from "chart.js/auto";
import { PROJECTS } from "@/lib/data";
import { formatBDT, getAllDonors, maskPhone } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

export default function DonorsClient() {
  const { viewMode, setViewMode } = useApp();
  const [countryFilter, setCountryFilter] = useState<string>("all");
  const [projectFilter, setProjectFilter] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const all = useMemo(() => getAllDonors(), []);

  const countriesSorted = useMemo(() => {
    const map: Record<string, { total: number; count: number }> = {};
    all.forEach((d) => {
      const c = d.country || "অন্যান্য";
      if (!map[c]) map[c] = { total: 0, count: 0 };
      map[c].total += d.amount;
      map[c].count += 1;
    });
    return Object.entries(map).sort((a, b) => b[1].total - a[1].total);
  }, [all]);

  const uniqueCountries = useMemo(
    () => countriesSorted.map((x) => x[0]),
    [countriesSorted]
  );

  const q = search.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      all.filter((d) => {
        const matchC = countryFilter === "all" || d.country === countryFilter;
        const matchP = projectFilter === "all" || d.projectId === projectFilter;
        const displayName =
          viewMode === "public" && d.anonymous ? "গোপন দাতা" : d.name;
        const matchQ =
          !q ||
          displayName.toLowerCase().includes(q) ||
          d.receipt.toLowerCase().includes(q) ||
          (d.country || "").toLowerCase().includes(q);
        return matchC && matchP && matchQ;
      }),
    [all, countryFilter, projectFilter, q, viewMode]
  );

  const filteredTotal = useMemo(
    () => filtered.reduce((s, d) => s + d.amount, 0),
    [filtered]
  );

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const chart = new Chart(el, {
      type: "bar",
      data: {
        labels: countriesSorted.map((x) => x[0]),
        datasets: [
          {
            label: "মোট অনুদান (৳)",
            data: countriesSorted.map((x) => x[1].total),
            backgroundColor: [
              "#0F172A",
              "#D97706",
              "#0F766E",
              "#2563EB",
              "#64748B",
            ],
            borderRadius: 8,
          },
        ],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: "#E2E8F0" } },
          y: { grid: { display: false } },
        },
      },
    });
    return () => {
      chart.destroy();
    };
  }, [countriesSorted]);

  return (
    <>
      <section className="bg-gradient-to-br from-navy to-navyMid text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#FBBF24] text-[11px] font-display font-bold tracking-[0.14em] uppercase">
              GLOBAL &amp; LOCAL SUPPORTERS
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              দাতাবৃন্দ ও দেশভিত্তিক অবদান।
            </h1>
            <p className="text-sm sm:text-base text-slate-200">
              কোন দেশ থেকে কোন প্রজেক্টে কত টাকা এসেছে তার স্বচ্ছ তালিকা। যেসব দাতা নাম প্রকাশ করতে চান না, তাদের দেশ দেখিয়েও ব্যক্তিগত পরিচয় গোপন রাখা হয়।
            </p>
          </div>
          <div className="inline-flex p-1 rounded-full bg-navy/60 border border-white/15 shrink-0 self-start">
            <button
              type="button"
              onClick={() => setViewMode("public")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                viewMode === "public"
                  ? "bg-amber text-white"
                  : "text-slate-200 hover:text-white"
              }`}
            >
              পাবলিক ভিউ
            </button>
            <button
              type="button"
              onClick={() => setViewMode("admin")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                viewMode === "admin"
                  ? "bg-amber text-white"
                  : "text-slate-200 hover:text-white"
              }`}
            >
              কমিটি অ্যাডমিন ভিউ
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Country Summary Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {countriesSorted.map(([country, info]) => {
              const active = countryFilter === country;
              return (
                <button
                  key={country}
                  type="button"
                  onClick={() =>
                    setCountryFilter((prev) =>
                      prev === country ? "all" : country
                    )
                  }
                  className={`text-left rounded-2xl border p-5 transition shadow-sm ${
                    active
                      ? "bg-navy text-white border-navy shadow-md"
                      : "bg-white text-ink border-line hover:border-navy/40"
                  }`}
                >
                  <div
                    className={`text-xs font-semibold ${
                      active ? "text-[#FBBF24]" : "text-muted"
                    }`}
                  >
                    {country}
                  </div>
                  <div
                    className={`text-xl font-bold tabular mt-1 ${
                      active ? "text-white" : "text-navy"
                    }`}
                  >
                    {formatBDT(info.total)}
                  </div>
                  <div
                    className={`text-[11px] mt-1 ${
                      active ? "text-slate-300" : "text-muted"
                    }`}
                  >
                    {info.count}টি অনুদান রেকর্ড
                  </div>
                </button>
              );
            })}
          </div>

          {/* Country Chart */}
          <div className="bg-white rounded-3xl border border-line p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-base sm:text-lg font-bold text-navy">
                দেশভিত্তিক মোট অনুদানের তুলনা (৳)
              </h2>
              <span className="text-xs text-muted">
                নমুনা ডেটা (রশিদ এন্ট্রি অনুযায়ী)
              </span>
            </div>
            <div className="relative h-64 w-full">
              <canvas ref={canvasRef} />
            </div>
          </div>

          {/* Filter Bar + Full Donor Table */}
          <div className="bg-white rounded-3xl border border-line p-6 space-y-5 shadow-sm">
            <div className="grid md:grid-cols-12 gap-3">
              <div className="md:col-span-3">
                <select
                  value={countryFilter}
                  onChange={(e) => setCountryFilter(e.target.value)}
                  className="styled-select w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-base sm:text-sm font-medium text-navy focus:outline-none focus:border-navy"
                >
                  <option value="all">সব দেশ ({uniqueCountries.length})</option>
                  {uniqueCountries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-4">
                <select
                  value={projectFilter}
                  onChange={(e) => setProjectFilter(e.target.value)}
                  className="styled-select w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-base sm:text-sm font-medium text-navy focus:outline-none focus:border-navy"
                >
                  <option value="all">সব প্রজেক্ট ({PROJECTS.length})</option>
                  {PROJECTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-5">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="নাম, দেশ বা রশিদ নম্বর লিখুন..."
                  className="w-full rounded-xl border border-line bg-canvas px-4 py-2.5 min-h-[44px] text-base sm:text-sm text-navy focus:outline-none focus:border-navy"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm bg-canvas rounded-xl px-4 py-2.5 border border-line">
              <span className="text-muted">
                দেখানো হচ্ছে:{" "}
                <strong className="text-navy">{filtered.length}টি রেকর্ড</strong>
              </span>
              <span className="font-bold text-teal tabular">
                ফিল্টারকৃত মোট: {formatBDT(filteredTotal)}
              </span>
            </div>

            <div className="text-[11px] text-muted sm:hidden mb-1.5 flex items-center gap-1">
              <span>ডানে স্ক্রোল করে পুরো তালিকা দেখুন →</span>
            </div>
            <div className="overflow-x-auto table-scroll">
              <table className="w-full min-w-[620px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line text-xs text-muted uppercase font-display">
                    <th className="py-3 pr-4">রশিদ</th>
                    <th className="py-3 pr-4">দাতার নাম</th>
                    <th className="py-3 pr-4">দেশ</th>
                    <th className="py-3 pr-4">প্রজেক্ট</th>
                    <th className="py-3 pr-4">মাধ্যম ও তারিখ</th>
                    <th className="py-3 pr-4">যোগাযোগ</th>
                    <th className="py-3 text-right">পরিমাণ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filtered.length > 0 ? (
                    filtered.map((d) => {
                      const showAnon = viewMode === "public" && d.anonymous;
                      return (
                        <tr key={d.receipt}>
                          <td className="py-3 pr-4 font-display text-xs font-bold text-amberDark">
                            {d.receipt}
                          </td>
                          <td className="py-3 pr-4 font-medium text-navy">
                            {showAnon ? "গোপন দাতা" : d.name}{" "}
                            {d.anonymous && viewMode === "admin" && (
                              <span className="ml-1 text-[10px] px-1.5 py-0.5 rounded bg-amberSoft text-amberDark">
                                গোপন
                              </span>
                            )}
                          </td>
                          <td className="py-3 pr-4">
                            <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-navySoft text-navy">
                              {d.country}
                            </span>
                          </td>
                          <td className="py-3 pr-4 text-xs">
                            <Link
                              href={`/projects/${d.projectId}`}
                              className="text-navy hover:text-amber hover:underline font-semibold"
                            >
                              {d.projectTitle}
                            </Link>
                          </td>
                          <td className="py-3 pr-4 text-xs text-muted">
                            {d.method} · {d.date}
                          </td>
                          <td className="py-3 pr-4 font-display text-xs text-muted">
                            {viewMode === "public"
                              ? maskPhone(d.phone)
                              : d.phone}
                          </td>
                          <td className="py-3 text-right font-bold tabular text-teal">
                            {formatBDT(d.amount)}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={7}
                        className="py-8 text-center text-sm text-muted"
                      >
                        এই ফিল্টারে কোনো দাতা পাওয়া যায়নি।
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
