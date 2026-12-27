"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Layers, MapPin, Stethoscope } from "lucide-react";
import { FIELD_UPDATES, ORG_CONFIG } from "@/lib/data";
import type { Project } from "@/lib/types";
import { formatBDT, maskPhone } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

type DetailTab = "overview" | "donors" | "expenses" | "proof" | "receipt";

function FallbackIcon({ name }: { name?: string }) {
  if (name === "stethoscope")
    return <Stethoscope className="w-12 h-12 text-[#FBBF24] mb-3" />;
  if (name === "book-open")
    return <BookOpen className="w-12 h-12 text-[#FBBF24] mb-3" />;
  return <Layers className="w-12 h-12 text-[#FBBF24] mb-3" />;
}

export default function ProjectDetailClient({ project }: { project: Project }) {
  const { viewMode, toggleViewMode, copyText, setSelectedAppealProjectId } =
    useApp();
  const [tab, setTab] = useState<DetailTab>("overview");

  const pct = Math.min(
    100,
    Math.round((project.raised / Math.max(1, project.target)) * 100)
  );
  const balance = Math.max(0, project.raised - project.spent);
  const sampleDonor = project.donors[0] || {
    receipt: "AIH-26-0001",
    name: "সম্মানিত দাতা",
    amount: 10000,
    method: "bKash",
    date: "আজ",
  };
  const updates = FIELD_UPDATES[project.id] || [];

  const tabs: { id: DetailTab; label: string }[] = [
    { id: "overview", label: "সারসংক্ষেপ" },
    { id: "donors", label: `দাতার তালিকা (${project.donors.length})` },
    { id: "expenses", label: `খাতভিত্তিক খরচ (${project.expenses.length})` },
    { id: "proof", label: "ফিল্ড আপডেট ও প্রমাণ" },
    { id: "receipt", label: "ডিজিটাল রশিদ" },
  ];

  const handleCopyReceipt = () => {
    const text = `${ORG_CONFIG.nameBn} - ডিজিটাল রশিদ\nরশিদ নং: ${sampleDonor.receipt}\nদাতা: ${sampleDonor.name}\nপ্রজেক্ট: ${project.title}\nপরিমাণ: ${formatBDT(sampleDonor.amount)} (${sampleDonor.method})`;
    copyText(text, "ডিজিটাল রশিদ কপি করা হয়েছে");
  };

  return (
    <>
      <section className="bg-gradient-to-br from-white via-canvas to-navySoft/60 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <Link href="/" className="hover:text-navy">
              হোম
            </Link>
            <span>/</span>
            <Link href="/projects" className="hover:text-navy">
              প্রজেক্টসমূহ
            </Link>
            <span>/</span>
            <span className="text-navy font-semibold">{project.title}</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 sm:h-80 object-cover rounded-3xl border border-line shadow-lg"
                />
              ) : (
                <div className="w-full h-64 sm:h-80 rounded-3xl bg-gradient-to-br from-navy to-navyMid flex flex-col items-center justify-center text-white shadow-lg">
                  <FallbackIcon name={project.icon} />
                  <div className="font-display text-xs uppercase tracking-widest text-slate-300">
                    {project.category}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-tealSoft text-teal">
                  {project.statusLabel}
                </span>
                <span className="text-xs font-display font-semibold text-muted">
                  {project.year} · {project.category}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-navy leading-tight">
                {project.title}
              </h1>
              <div className="space-y-2 rounded-2xl bg-white border border-line p-5 shadow-sm">
                <div className="flex justify-between text-sm tabular">
                  <span className="font-bold text-navy">
                    সংগৃহীত: {formatBDT(project.raised)}
                  </span>
                  <span className="font-bold text-teal">{pct}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal to-navyMid"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted tabular">
                  <span>লক্ষ্যমাত্রা: {formatBDT(project.target)}</span>
                  <span>
                    ব্যয়: {formatBDT(project.spent)} · স্থিতি:{" "}
                    {formatBDT(balance)}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href={`/donate?project=${project.id}`}
                  onClick={() => setSelectedAppealProjectId(project.id)}
                  className="px-6 py-3 rounded-full bg-amber hover:bg-amberDark text-white text-sm font-bold transition shadow-sm"
                >
                  এই প্রজেক্টে সহায়তা করুন
                </Link>
                <Link
                  href="/projects"
                  className="px-5 py-3 rounded-full bg-white border border-line text-navy text-sm font-semibold hover:bg-navySoft transition"
                >
                  ← সব প্রজেক্ট
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-line overflow-hidden shadow-sm">
            <div className="px-4 sm:px-6 py-3 border-b border-line flex gap-2 overflow-x-auto no-scrollbar bg-canvas/50">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition ${
                    tab === t.id
                      ? "bg-navy text-white shadow-sm"
                      : "text-muted hover:text-navy hover:bg-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-5 sm:p-8">
              {tab === "overview" && (
                <div className="space-y-4 max-w-3xl">
                  <h3 className="text-xl font-bold text-navy">
                    প্রকল্পের বিবরণ ও উদ্দেশ্য
                  </h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4 pt-2">
                    <div className="rounded-xl bg-canvas border border-line p-4 text-sm">
                      <span className="text-muted">বাস্তবায়ন এলাকা:</span>
                      <div className="font-semibold text-navy mt-0.5">
                        {project.location}
                      </div>
                    </div>
                    <div className="rounded-xl bg-canvas border border-line p-4 text-sm">
                      <span className="text-muted">উপকারভোগী:</span>
                      <div className="font-semibold text-navy mt-0.5">
                        {project.beneficiaries}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {tab === "donors" && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-canvas border border-line rounded-xl px-4 py-3 text-xs sm:text-sm">
                    <span>
                      ভিউ মোড:{" "}
                      <strong className="text-navy">
                        {viewMode === "public"
                          ? "পাবলিক (ফোন ও গোপন দাতা সুরক্ষিত)"
                          : "কমিটি অ্যাডমিন (পূর্ণ তথ্য)"}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={toggleViewMode}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-line font-bold text-navy hover:bg-navySoft text-xs transition"
                    >
                      ভিউ পরিবর্তন করুন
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
                          <th className="py-3 pr-4">দাতা</th>
                          <th className="py-3 pr-4">মাধ্যম ও তারিখ</th>
                          <th className="py-3 pr-4">সংগ্রহকারী</th>
                          <th className="py-3 text-right">পরিমাণ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {project.donors.map((d) => (
                          <tr key={d.receipt}>
                            <td className="py-3 pr-4 font-display text-xs font-bold text-amberDark">
                              {d.receipt}
                            </td>
                            <td className="py-3 pr-4 font-medium text-navy">
                              {viewMode === "public" && d.anonymous
                                ? "গোপন দাতা"
                                : d.name}
                              <div className="text-[11px] text-muted font-display">
                                {viewMode === "public"
                                  ? maskPhone(d.phone)
                                  : d.phone}
                              </div>
                            </td>
                            <td className="py-3 pr-4 text-xs text-muted">
                              {d.method} · {d.date}
                            </td>
                            <td className="py-3 pr-4 text-xs text-muted">
                              {d.collector}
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
              )}

              {tab === "expenses" &&
                (project.expenses.length === 0 ? (
                  <div className="rounded-xl bg-canvas border border-line p-8 text-center text-sm text-muted">
                    এই প্রকল্পটি এখনো পরিকল্পিত পর্যায়ে রয়েছে—তাই কোনো খরচ এন্ট্রি করা হয়নি।
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-[11px] text-muted sm:hidden mb-1.5 flex items-center gap-1">
                      <span>ডানে স্ক্রোল করে পুরো তালিকা দেখুন →</span>
                    </div>
                    <div className="overflow-x-auto table-scroll">
                      <table className="w-full min-w-[620px] text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-line text-xs text-muted uppercase font-display">
                            <th className="py-3 pr-4">খরচের খাত</th>
                            <th className="py-3 pr-4">সরবরাহকারী</th>
                            <th className="py-3 pr-4">ক্যাশমেমো</th>
                            <th className="py-3 text-right">পরিমাণ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line">
                          {project.expenses.map((e) => (
                            <tr key={e.memo}>
                              <td className="py-3 pr-4 font-medium text-navy">
                                {e.item}
                              </td>
                              <td className="py-3 pr-4 text-xs text-muted">
                                {e.vendor}
                              </td>
                              <td className="py-3 pr-4">
                                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-navySoft text-navy">
                                  {e.memo}
                                </span>
                              </td>
                              <td className="py-3 text-right font-bold tabular text-navy">
                                {formatBDT(e.amount)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="rounded-xl bg-tealSoft border border-teal/20 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-bold text-navy">
                        মোট ব্যয়: {formatBDT(project.spent)}
                      </span>
                      <span className="font-bold text-amberDark">
                        অবশিষ্ট তহবিল: {formatBDT(balance)}
                      </span>
                    </div>
                  </div>
                ))}

              {tab === "proof" && (
                <div className="space-y-4 max-w-3xl">
                  <div className="text-xs text-muted bg-canvas border border-line rounded-xl px-4 py-3">
                    মাঠপর্যায়ের অগ্রগতি ও লোকেশন প্রুফ (প্রোটোটাইপ নমুনা কো-অর্ডিনেট)। পরবর্তীতে ডাটাবেজ যুক্ত হলে এখানে প্রতিটি আপডেটের সাথে সরাসরি ছবি ও গুগল ম্যাপ লিংক যুক্ত করা যাবে।
                  </div>
                  <div className="space-y-3">
                    {updates.map((u, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-canvas border border-line border-l-4 border-l-teal p-5 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-tealSoft text-teal">
                            {u.phase}
                          </span>
                          <span className="text-xs font-display text-muted">
                            {u.date}
                          </span>
                        </div>
                        <p className="text-sm text-ink leading-relaxed">
                          {u.note}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-muted pt-1">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-amber" />{" "}
                            {u.location}
                          </span>
                          <span className="font-display">{u.gps}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === "receipt" && (
                <div className="rounded-2xl border-2 border-dashed border-navy/25 bg-canvas p-6 sm:p-8 space-y-4 max-w-2xl">
                  <div className="flex items-start justify-between border-b border-line pb-4">
                    <div>
                      <div className="text-lg font-bold text-navy">
                        {ORG_CONFIG.nameBn}
                      </div>
                      <div className="text-xs text-muted">
                        ডিজিটাল অনুদান মানি রশিদ (নমুনা)
                      </div>
                    </div>
                    <div className="text-right font-display text-xs">
                      <div className="font-bold text-amberDark">
                        {sampleDonor.receipt}
                      </div>
                      <div className="text-muted">{sampleDonor.date}</div>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-muted">দাতার নাম:</span>{" "}
                      <strong className="text-navy">{sampleDonor.name}</strong>
                    </div>
                    <div>
                      <span className="text-muted">প্রজেক্ট:</span>{" "}
                      <strong className="text-navy">{project.title}</strong>
                    </div>
                    <div>
                      <span className="text-muted">মাধ্যম:</span>{" "}
                      <strong className="text-navy">{sampleDonor.method}</strong>
                    </div>
                    <div>
                      <span className="text-muted">পরিমাণ:</span>{" "}
                      <strong className="text-teal text-base tabular">
                        {formatBDT(sampleDonor.amount)}
                      </strong>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-line flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopyReceipt}
                      className="px-5 py-2.5 rounded-full bg-navy text-white text-xs font-bold hover:bg-navyMid transition"
                    >
                      রশিদের টেক্সট কপি করুন
                    </button>
                    <Link
                      href={`/donate?project=${project.id}`}
                      onClick={() => setSelectedAppealProjectId(project.id)}
                      className="px-5 py-2.5 rounded-full bg-white border border-line text-navy text-xs font-bold hover:bg-navySoft transition"
                    >
                      আবেদনপত্র তৈরি করুন
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
