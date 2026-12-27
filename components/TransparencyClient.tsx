"use client";

import { useEffect, useMemo, useRef } from "react";
import Chart from "chart.js/auto";
import { Printer } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { formatBDT, getAllDonors, getTotals, maskPhone } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

export default function TransparencyClient() {
  const { viewMode, setViewMode } = useApp();
  const barRef = useRef<HTMLCanvasElement | null>(null);
  const doughRef = useRef<HTMLCanvasElement | null>(null);

  const { raised, spent, balance } = useMemo(() => getTotals(), []);
  const allDonors = useMemo(() => getAllDonors(), []);

  useEffect(() => {
    const bEl = barRef.current;
    const dEl = doughRef.current;
    let barChart: Chart | null = null;
    let doughChart: Chart | null = null;

    if (bEl) {
      barChart = new Chart(bEl, {
        type: "bar",
        data: {
          labels: PROJECTS.map((p) => p.title.split(" ").slice(0, 2).join(" ")),
          datasets: [
            {
              label: "সংগ্রহ (লক্ষ ৳)",
              data: PROJECTS.map((p) => Number((p.raised / 100000).toFixed(2))),
              backgroundColor: "#0F172A",
              borderRadius: 6,
            },
            {
              label: "ব্যয় (লক্ষ ৳)",
              data: PROJECTS.map((p) => Number((p.spent / 100000).toFixed(2))),
              backgroundColor: "#D97706",
              borderRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: { grid: { color: "#E2E8F0" } },
            x: { grid: { display: false } },
          },
        },
      });
    }

    if (dEl) {
      doughChart = new Chart(dEl, {
        type: "doughnut",
        data: {
          labels: [
            "নিরাপদ পানি",
            "শিক্ষা ও বৃত্তি",
            "শীত ও ত্রাণ",
            "স্বাস্থ্যসেবা",
            "প্রশাসন",
          ],
          datasets: [
            {
              data: [30, 27, 25, 12.2, 5.8],
              backgroundColor: [
                "#0F172A",
                "#0F766E",
                "#D97706",
                "#2563EB",
                "#94A3B8",
              ],
              borderWidth: 2,
              borderColor: "#fff",
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "62%",
          plugins: { legend: { position: "bottom" } },
        },
      });
    }

    return () => {
      if (barChart) barChart.destroy();
      if (doughChart) doughChart.destroy();
    };
  }, []);

  return (
    <>
      <section className="bg-gradient-to-br from-navy to-navyMid text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#FBBF24] text-[11px] font-display font-bold tracking-[0.14em] uppercase">
              OPEN FINANCIAL LEDGER
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              স্বচ্ছ হিসাব ড্যাশবোর্ড।
            </h1>
            <p className="text-sm sm:text-base text-slate-200">
              সব প্রজেক্টের সম্মিলিত আয়-ব্যয়, খাতভিত্তিক বণ্টন এবং দাতার গোপনীয়তা নিয়ন্ত্রণের লাইভ প্রিভিউ।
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-line border-t-4 border-t-navy p-5 shadow-sm">
              <div className="text-xs text-muted">সর্বমোট সংগৃহীত তহবিল</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-navy tabular mt-1">
                {formatBDT(raised)}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-line border-t-4 border-t-amber p-5 shadow-sm">
              <div className="text-xs text-muted">প্রকল্পে মোট ব্যয়</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-amberDark tabular mt-1">
                {formatBDT(spent)}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-line border-t-4 border-t-teal p-5 shadow-sm">
              <div className="text-xs text-muted">বর্তমান তহবিল স্থিতি</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-teal tabular mt-1">
                {formatBDT(balance)}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-line border-t-4 border-t-navyMid p-5 shadow-sm">
              <div className="text-xs text-muted">প্রশাসনিক ব্যয় অনুপাত</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-navy tabular mt-1">
                ৫.৮%
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-3xl border border-line p-6 shadow-sm">
              <h2 className="text-base sm:text-lg font-bold text-navy mb-4">
                প্রজেক্টভিত্তিক সংগ্রহ বনাম ব্যয় (৳ লক্ষ)
              </h2>
              <div className="relative h-72 w-full">
                <canvas ref={barRef} />
              </div>
            </div>
            <div className="lg:col-span-5 bg-white rounded-3xl border border-line p-6 shadow-sm">
              <h2 className="text-base sm:text-lg font-bold text-navy mb-4">
                খাতভিত্তিক মোট তহবিল বণ্টন (%)
              </h2>
              <div className="relative h-72 w-full">
                <canvas ref={doughRef} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-line p-6 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-navy">
                  সাম্প্রতিক অনুদান লেজার
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  {viewMode === "public"
                    ? "পাবলিক ভিউ চালু: ব্যক্তিগত ফোন ও গোপন দাতা সুরক্ষিত।"
                    : "কমিটি অ্যাডমিন ভিউ চালু: পূর্ণ তথ্য দৃশ্যমান।"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-2 px-4 py-2 rounded-full border border-line hover:bg-navySoft text-xs sm:text-sm font-bold text-navy transition"
              >
                <Printer className="w-4 h-4 text-amber" /> প্রিন্ট / PDF
              </button>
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
                    <th className="py-3 pr-4">প্রজেক্ট</th>
                    <th className="py-3 pr-4">মাধ্যম</th>
                    <th className="py-3 pr-4">যোগাযোগ</th>
                    <th className="py-3 text-right">পরিমাণ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {allDonors.map((d) => (
                    <tr key={d.receipt}>
                      <td className="py-3 pr-4 font-display text-xs font-bold text-amberDark">
                        {d.receipt}
                      </td>
                      <td className="py-3 pr-4 font-medium text-navy">
                        {viewMode === "public" && d.anonymous
                          ? "গোপন দাতা"
                          : d.name}
                      </td>
                      <td className="py-3 pr-4 text-xs text-muted">
                        {d.projectTitle}
                      </td>
                      <td className="py-3 pr-4 text-xs text-muted">
                        {d.method}
                      </td>
                      <td className="py-3 pr-4 font-display text-xs text-muted">
                        {viewMode === "public" ? maskPhone(d.phone) : d.phone}
                      </td>
                      <td className="py-3 text-right font-bold tabular text-teal">
                        {formatBDT(d.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
