"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarHeart,
  CheckCircle2,
  Droplets,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  FUND_OPTIONS,
  HOME_FAQS,
  ORG_CONFIG,
  PRESET_AMOUNTS,
  PROJECTS,
} from "@/lib/data";
import type { Currency, DonationFreq } from "@/lib/types";
import { formatBDT, getTotals } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import ProjectCard from "./ProjectCard";

const IMPACT_PREVIEWS: Record<Currency, Record<number, string>> = {
  BDT: {
    500: "৳ ৫০০ = ১টি পরিবারের ১ সপ্তাহের বিশুদ্ধ পানি ও জরুরি খাদ্য সহায়তা",
    1000: "৳ ১,০০০ = ২টি সুবিধাবঞ্চিত পরিবারের জন্য উন্নতমানের শীতবস্ত্র কম্বল",
    2500: "৳ ২,৫০০ = ১ জন গ্রামীণ শিক্ষার্থীর মাসিক শিক্ষা বৃত্তি ও বই-খাতা",
    5000: "৳ ৫,০০০ = গভীর নলকূপের প্ল্যাটফর্ম ও পানির আর্সেনিক পরীক্ষার অংশীদারিত্ব",
  },
  USD: {
    10: "$10 = ২টি পরিবারের জন্য শীতবস্ত্র ও জরুরি ত্রাণ সহায়তা",
    25: "$25 = ১ জন গ্রামীণ শিক্ষার্থীর মাসিক বৃত্তি ও স্কুল সামগ্রী",
    50: "$50 = ১টি গভীর নলকূপের আর্সেনিক পরীক্ষা ও রক্ষণাবেক্ষণ",
    100: "$100 = ৪ জন শিক্ষার্থীর বার্ষিক বই, খাতা ও ইউনিফর্ম সহায়তা",
  },
};

export default function HomeClient() {
  const { lang } = useApp();
  const isEn = lang === "en";
  const { raised } = getTotals();
  const featured = PROJECTS.filter((p) => p.featured);

  const [quickFreq, setQuickFreq] = useState<DonationFreq>("once");
  const [quickCurrency, setQuickCurrency] = useState<Currency>("BDT");
  const [quickFund, setQuickFund] = useState<string>(FUND_OPTIONS[0]);
  const [quickAmount, setQuickAmount] = useState<number>(1000);
  const [openFaqIdx, setOpenFaqIdx] = useState<Record<number, boolean>>({});

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const impactPreviewText = IMPACT_PREVIEWS[quickCurrency][quickAmount];

  return (
    <>
      {/* 1. Immersive Full-Bleed Photo Hero + Embedded Quick Donation Widget */}
      <section className="relative overflow-hidden bg-navy">
        <img
          src={ORG_CONFIG.heroImg}
          alt="আল-ইহসান ফাউন্ডেশনের কার্যক্রম"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navyMid/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-white">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
                <span className="w-2 h-2 rounded-full bg-[#FBBF24]" />
                <span className="font-display text-[11px] font-bold tracking-[0.14em] uppercase text-slate-100">
                  EST. 2006 · SYLHET, BANGLADESH · REG: SYL-2006-4812
                </span>
              </div>

              <h1 className="hero-title-mobile text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.15] tracking-tight">
                {isEn ? (
                  <>
                    Humanity with Trust.
                    <br />
                    <span className="text-[#FBBF24]">Every Taka</span>{" "}
                    Accounted.
                  </>
                ) : (
                  <>
                    বিশ্বাসের সাথে মানবতা।
                    <br />
                    <span className="text-[#FBBF24]">প্রতিটি টাকার</span> স্বচ্ছ
                    হিসাব।
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {isEn
                  ? "A dedicated community foundation serving Sylhet since 2006. Explore our projects, 20-year history, and open project-wise financial reports."
                  : "২০০৬ সাল থেকে শিক্ষা, বিশুদ্ধ পানি ও জরুরি মানবিক সহায়তায় কাজ করছে আল-ইহসান ফাউন্ডেশন। প্রতিটি প্রকল্পের হিসাব আলাদা পেজে সবার জন্য উন্মুক্ত।"}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-amber hover:bg-amberDark text-white font-bold text-sm sm:text-base transition shadow-lg"
                >
                  <span>
                    {isEn ? "Explore Projects" : "প্রজেক্ট ও হিসাব দেখুন"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/transparency"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold text-sm sm:text-base transition"
                >
                  <ShieldCheck className="w-4 h-4 text-[#FBBF24]" />
                  <span>
                    {isEn ? "Open Ledger" : "স্বচ্ছ হিসাব ড্যাশবোর্ড"}
                  </span>
                </Link>
              </div>

              {/* Recent Donor Live Pill */}
              <div className="pt-2">
                <Link
                  href="/donors"
                  className="bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 inline-flex items-center gap-3 transition"
                >
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2DD4BF] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#14B8A6]" />
                  </span>
                  <span className="text-xs sm:text-sm text-slate-100">
                    সাম্প্রতিক অবদান:{" "}
                    <strong className="text-white">
                      প্রবাসী বন্ধু পরিষদ (যুক্তরাষ্ট্র)
                    </strong>{" "}
                    ·{" "}
                    <span className="font-bold text-[#FBBF24] tabular">
                      ৳ ৫,০০,০০০
                    </span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 shrink-0 hidden sm:block" />
                </Link>
              </div>
            </div>

            {/* Right Embedded Quick Donation Box */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-white/20 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-display font-bold uppercase tracking-wider text-amber">
                      QUICK CONTRIBUTION
                    </div>
                    <h2 className="text-xl font-bold text-navy mt-0.5">
                      তাৎক্ষণিক অনুদান
                    </h2>
                  </div>
                  <div className="inline-flex p-1 rounded-full bg-canvas border border-line font-display shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setQuickCurrency("BDT");
                        setQuickAmount(PRESET_AMOUNTS.BDT[1]);
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                        quickCurrency === "BDT"
                          ? "bg-amber text-white"
                          : "text-muted hover:text-navy"
                      }`}
                    >
                      BDT
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setQuickCurrency("USD");
                        setQuickAmount(PRESET_AMOUNTS.USD[1]);
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                        quickCurrency === "USD"
                          ? "bg-amber text-white"
                          : "text-muted hover:text-navy"
                      }`}
                    >
                      USD
                    </button>
                  </div>
                </div>

                {/* Frequency Segmented Toggle */}
                <div className="grid grid-cols-2 p-1 rounded-xl bg-canvas border border-line">
                  <button
                    type="button"
                    onClick={() => setQuickFreq("once")}
                    className={`py-2 rounded-lg text-xs sm:text-sm font-bold transition ${
                      quickFreq === "once"
                        ? "bg-navy text-white shadow-sm"
                        : "text-muted hover:text-navy"
                    }`}
                  >
                    এককালীন
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickFreq("monthly")}
                    className={`py-2 rounded-lg text-xs sm:text-sm font-bold transition ${
                      quickFreq === "monthly"
                        ? "bg-navy text-white shadow-sm"
                        : "text-muted hover:text-navy"
                    }`}
                  >
                    মাসিক নিয়মিত
                  </button>
                </div>

                {/* Fund Select */}
                <div>
                  <label
                    className="block text-xs font-semibold text-muted mb-1.5"
                    htmlFor="quickFundSelect"
                  >
                    তহবিল নির্বাচন করুন
                  </label>
                  <select
                    id="quickFundSelect"
                    value={quickFund}
                    onChange={(e) => setQuickFund(e.target.value)}
                    className="styled-select w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-base sm:text-sm font-medium text-navy focus:outline-none focus:border-navy"
                  >
                    {FUND_OPTIONS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preset Amounts */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PRESET_AMOUNTS[quickCurrency].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setQuickAmount(amt)}
                      className={`py-2.5 rounded-xl border text-sm font-bold tabular transition ${
                        quickAmount === amt
                          ? "bg-amberSoft border-amber text-amberDark"
                          : "bg-white border-line text-ink hover:border-navy/40"
                      }`}
                    >
                      {quickCurrency === "BDT"
                        ? "৳ " + amt.toLocaleString("en-IN")
                        : "$ " + amt}
                    </button>
                  ))}
                </div>

                {/* Live Impact Preview */}
                {impactPreviewText && (
                  <div className="bg-tealSoft border border-teal/20 rounded-xl px-3.5 py-2.5 text-xs text-teal font-medium flex items-start gap-2 leading-relaxed">
                    <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-teal" />
                    <span>{impactPreviewText}</span>
                  </div>
                )}

                <Link
                  href="/donate"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-amber hover:bg-amberDark text-white font-bold text-sm transition shadow-md"
                >
                  <span>
                    {quickFund}-এ {quickFreq === "monthly" ? "মাসিক " : ""}
                    {quickCurrency === "BDT"
                      ? "৳ " + quickAmount.toLocaleString("en-IN")
                      : "$ " + quickAmount}{" "}
                    সহায়তা পাঠান
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <p className="text-[11px] text-center text-muted">
                  যাকাত ও সাদাকায়ে জারিয়া তহবিল আলাদাভাবে সংরক্ষিত ও অডিটকৃত।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Crisp Impact Proof & Live Fund Strip */}
      <section className="bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-4 lg:divide-x lg:divide-line">
            <div className="lg:px-5 first:lg:pl-0 col-span-2 md:col-span-1">
              <div className="text-xs font-semibold text-muted">মোট সংগৃহীত</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-teal tabular mt-0.5">
                {formatBDT(raised)}
              </div>
            </div>
            <div className="lg:px-5">
              <div className="text-2xl sm:text-3xl font-extrabold text-navy tabular">
                ২০ বছর
              </div>
              <div className="text-xs sm:text-sm text-muted mt-0.5">
                নিরবচ্ছিন্ন কার্যক্রম
              </div>
            </div>
            <div className="lg:px-5">
              <div className="text-2xl sm:text-3xl font-extrabold text-navy tabular">
                ৫টি প্রকল্প
              </div>
              <div className="text-xs sm:text-sm text-muted mt-0.5">
                অডিটকৃত প্রধান উদ্যোগ
              </div>
            </div>
            <div className="lg:px-5">
              <div className="text-2xl sm:text-3xl font-extrabold text-navy tabular">
                ১২,৪০০+
              </div>
              <div className="text-xs sm:text-sm text-muted mt-0.5">
                সরাসরি উপকৃত পরিবার
              </div>
            </div>
            <div className="lg:px-5">
              <div className="text-2xl sm:text-3xl font-extrabold text-amber tabular">
                ১,৮৫০+
              </div>
              <div className="text-xs sm:text-sm text-muted mt-0.5">
                নিবন্ধিত ও নিয়মিত দাতা
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Projects */}
      <section className="py-16 sm:py-24 bg-canvas border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-xl">
              <div className="eyebrow">FEATURED INITIATIVES</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy">
                প্রধান প্রকল্পসমূহ।
              </h2>
              <p className="text-sm text-muted">
                যেকোনো প্রজেক্টে ক্লিক করে তার নিজস্ব পেজে দাতার তালিকা, খাতভিত্তিক খরচ ও ডিজিটাল রশিদ দেখুন।
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-line hover:border-navy/40 text-sm font-bold text-navy transition shadow-sm"
            >
              <span>সব প্রজেক্ট দেখুন ({PROJECTS.length}টি)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bento Transparency Spotlight & Visual Fund-Split Bar */}
      <section className="py-16 sm:py-24 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="eyebrow">OPEN ACCOUNTABILITY</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy leading-tight">
                কীভাবে প্রতিটি টাকার হিসাব আমরা উন্মুক্ত রাখি।
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                প্রতিটি অনুদানের বিপরীতে সিরিয়াল নম্বরসহ ডিজিটাল মানি রশিদ তৈরি হয়, আর খরচের প্রতিটি খাতে মেমো সংযুক্ত থাকে। দাতার গোপনীয়তা রক্ষার জন্য রয়েছে পাবলিক ও কমিটি অ্যাডমিন ভিউ।
              </p>
            </div>
            <Link
              href="/transparency"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy hover:bg-navyMid text-white font-bold text-sm transition shrink-0 self-start lg:self-auto shadow-sm"
            >
              <span>স্বচ্ছ হিসাব ড্যাশবোর্ড খুলুন</span>
              <ArrowRight className="w-4 h-4 text-[#FBBF24]" />
            </Link>
          </div>

          {/* Horizontal Stacked Allocation Bar Card */}
          <div className="rounded-3xl bg-canvas border border-line p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base sm:text-lg font-bold text-navy">
                তহবিল বণ্টন কাঠামো (গড় অনুপাত)
              </h3>
              <span className="text-xs font-semibold text-muted tabular">
                মোট ১০০% অডিটকৃত হিসাব
              </span>
            </div>

            <div className="h-6 sm:h-7 w-full rounded-full overflow-hidden flex bg-slate-200 shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-navy to-teal flex items-center justify-center text-[11px] font-bold text-white tabular"
                style={{ width: "94.2%" }}
              >
                ৯৪.২% সরাসরি মানবিক প্রকল্পে
              </div>
              <div
                className="h-full bg-amber"
                style={{ width: "5.8%" }}
                title="৫.৮% প্রশাসনিক ব্যয়"
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
              <div className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-gradient-to-r from-navy to-teal" />
                <span className="text-ink font-semibold">
                  সরাসরি প্রকল্প বাস্তবায়ন:{" "}
                  <strong className="text-teal tabular">৯৪.২%</strong>
                </span>
              </div>
              <div className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber" />
                <span className="text-ink font-semibold">
                  প্রশাসনিক ও পরিচালনা ব্যয়:{" "}
                  <strong className="text-amberDark tabular">৫.৮%</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Bento Metric Trio */}
          <div className="grid md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-navy text-white p-7 space-y-2 shadow-sm">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#FBBF24] tabular">
                ৯৪.২%
              </div>
              <div className="font-bold text-base">সরাসরি প্রকল্পে ব্যয় অনুপাত</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                দাতাদের অনুদানের প্রায় পুরো অংশই সরাসরি মাঠপর্যায়ের মানুষের কল্যাণে পৌঁছে দেওয়া হয়।
              </p>
            </div>
            <div className="rounded-2xl bg-amberSoft border border-amber/25 p-7 space-y-2">
              <div className="text-3xl sm:text-4xl font-extrabold text-amberDark tabular">
                ৫.৮%
              </div>
              <div className="font-bold text-base text-navy">
                সর্বনিম্ন প্রশাসনিক ব্যয়
              </div>
              <p className="text-xs text-muted leading-relaxed">
                স্বেচ্ছাসেবকদের শ্রম ও ডিজিটাল ব্যবস্থাপনার মাধ্যমে অফিসিয়াল খরচ ন্যূনতম রাখা হয়।
              </p>
            </div>
            <div className="rounded-2xl bg-tealSoft border border-teal/20 p-7 space-y-2">
              <div className="text-3xl sm:text-4xl font-extrabold text-teal tabular flex items-center gap-2">
                <span>১০০%</span>
                <CheckCircle2 className="w-6 h-6 text-teal" />
              </div>
              <div className="font-bold text-base text-navy">
                ডিজিটাল রশিদ ও মেমো
              </div>
              <p className="text-xs text-muted leading-relaxed">
                প্রতিটি অনুদান ও ব্যয়ের বিপরীতে সিরিয়াল নম্বরযুক্ত ডিজিটাল রশিদ ও ক্যাশমেমো সংরক্ষিত।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 3 Focus Areas + Dual Archive & Committee Bento Links */}
      <section className="py-16 sm:py-20 bg-canvas border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2 max-w-xl">
                <div className="eyebrow">OUR FOCUS AREAS</div>
                <h2 className="text-3xl sm:text-4xl font-bold text-navy">
                  যে তিনটি খাতে আমাদের দীর্ঘমেয়াদি কাজ।
                </h2>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-amber transition"
              >
                <span>আমাদের গল্প ও ভবিষ্যৎ পরিকল্পনা</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl border border-line border-t-4 border-t-teal p-7 space-y-4 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-tealSoft flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-teal" />
                </div>
                <h3 className="text-xl font-bold text-navy">
                  নিরাপদ পানি ও স্যানিটেশন
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  হাওরাঞ্চল ও বন্যাকবলিত এলাকায় গভীর নলকূপ ও স্থায়ী ফিল্টার স্টেশন স্থাপন।
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-line border-t-4 border-t-navy p-7 space-y-4 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-navySoft flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-navy" />
                </div>
                <h3 className="text-xl font-bold text-navy">
                  শিক্ষা ও বৃত্তি সহায়তা
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  গ্রামীণ শিক্ষার্থীদের মাসিক বৃত্তি, বই-খাতা ও ডিজিটাল পাঠাগার নির্মাণ।
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-line border-t-4 border-t-amber p-7 space-y-4 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-amberSoft flex items-center justify-center">
                  <HeartHandshake className="w-5 h-5 text-amberDark" />
                </div>
                <h3 className="text-xl font-bold text-navy">
                  জরুরি ত্রাণ ও স্বাস্থ্যসেবা
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  শীতবস্ত্র, বন্যায় খাদ্য সহায়তা এবং ভ্রাম্যমাণ চক্ষু ও প্রাথমিক স্বাস্থ্য ক্যাম্প।
                </p>
              </div>
            </div>
          </div>

          {/* Dual Bento Links */}
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/archive"
              className="editorial-card rounded-2xl p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="eyebrow">2006–2026 TIMELINE</div>
                <h3 className="text-2xl font-bold text-navy">
                  ২০ বছরের কাজের আর্কাইভ
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  প্রতিষ্ঠার পর থেকে বছরভিত্তিক উল্লেখযোগ্য কাজ ও আনুমানিক বাজেটের সংক্ষিপ্ত ইতিহাস দেখুন।
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-navy">
                টাইমলাইন দেখুন <ArrowRight className="w-4 h-4 text-amber" />
              </span>
            </Link>

            <Link
              href="/committee"
              className="editorial-card rounded-2xl p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="eyebrow">GOVERNANCE &amp; TEAM</div>
                <h3 className="text-2xl font-bold text-navy">
                  কার্যনির্বাহী কমিটি ও টিম
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  যাঁদের নেতৃত্বে, পরামর্শে এবং স্বেচ্ছাশ্রমে আল-ইহসান ফাউন্ডেশন পরিচালিত হচ্ছে।
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-navy">
                কমিটি দেখুন <ArrowRight className="w-4 h-4 text-amber" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Get Involved */}
      <section className="py-16 sm:py-20 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 max-w-2xl mb-10">
            <div className="eyebrow">GET INVOLVED</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy">
              শুধু অনুদান নয়—আপনিও যুক্ত হতে পারেন।
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Link
              href="/donate"
              className="editorial-card rounded-2xl p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-amberSoft flex items-center justify-center">
                  <CalendarHeart className="w-5 h-5 text-amberDark" />
                </div>
                <h3 className="text-xl font-bold text-navy">নিয়মিত দাতা</h3>
                <p className="text-sm text-muted leading-relaxed">
                  মাসিক ছোট্ট একটি অঙ্ক দিয়ে শিক্ষা বৃত্তি ও চলমান প্রকল্পগুলোকে সচল রাখুন।
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-navy">
                শুরু করুন <ArrowRight className="w-4 h-4 text-amber" />
              </span>
            </Link>

            <Link
              href="/committee"
              className="editorial-card rounded-2xl p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-navySoft flex items-center justify-center">
                  <Award className="w-5 h-5 text-navy" />
                </div>
                <h3 className="text-xl font-bold text-navy">
                  আজীবন ও দাতা সদস্য
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  স্থায়ী অবকাঠামো ও দীর্ঘমেয়াদি পরিকল্পনায় পরামর্শ ও তহবিল দিয়ে অংশীদার হোন।
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-navy">
                কমিটির সাথে যোগাযোগ <ArrowRight className="w-4 h-4 text-amber" />
              </span>
            </Link>

            <Link
              href="/committee"
              className="editorial-card rounded-2xl p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-tealSoft flex items-center justify-center">
                  <Users className="w-5 h-5 text-teal" />
                </div>
                <h3 className="text-xl font-bold text-navy">স্বেচ্ছাসেবক দল</h3>
                <p className="text-sm text-muted leading-relaxed">
                  মাঠপর্যায়ে ত্রাণ বিতরণ, জরিপ ও স্বচ্ছ হিসাব সংরক্ষণে আমাদের সাথে কাজ করুন।
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-navy">
                টিম দেখুন <ArrowRight className="w-4 h-4 text-amber" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Compact FAQ Accordion */}
      <section className="py-16 sm:py-20 bg-canvas border-b border-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <div className="eyebrow">FREQUENTLY ASKED</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              সচরাচর জিজ্ঞাসিত প্রশ্ন
            </h2>
          </div>
          <div className="space-y-3">
            {HOME_FAQS.map((f, idx) => {
              const isOpen = !!openFaqIdx[idx];
              return (
                <div
                  key={f.q}
                  className="bg-white rounded-2xl border border-line px-5 sm:px-6 shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-bold text-navy text-sm sm:text-base">
                      {f.q}
                    </span>
                    <span
                      className="text-xl font-normal text-amber shrink-0 transition-transform duration-200"
                      style={{
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-muted leading-relaxed border-t border-line/70 pt-3">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Framed Dark-Navy Final CTA Banner */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-navy to-navyMid text-white p-8 sm:p-14 text-center shadow-xl space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#FBBF24] text-[11px] font-display font-bold tracking-widest uppercase">
              JOIN THE MISSION
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              পরবর্তী মানবিক উদ্যোগে যুক্ত হোন।
            </h2>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
              যেকোনো চলমান প্রকল্পে সরাসরি সহায়তা পাঠান অথবা অফিসিয়াল চাঁদার আবেদনপত্র তৈরি করে শেয়ার করুন।
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <Link
                href="/donate"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-amber hover:bg-amberDark text-white font-bold transition shadow-md"
              >
                অনুদান ও আবেদনপত্র
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold transition"
              >
                সব প্রজেক্ট দেখুন
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
