"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarHeart,
  Droplets,
  FileText,
  GraduationCap,
  HeartHandshake,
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

  return (
    <>
      {/* Hero */}
      <section className="border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-16 sm:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ochreSoft border border-ochre/25">
                <span className="w-2 h-2 rounded-full bg-ochre" />
                <span className="eyebrow text-[11px]">
                  EST. 2006 · SYLHET, BANGLADESH
                </span>
              </div>
              <h1 className="hero-title-mobile text-4xl sm:text-5xl font-bold leading-[1.16] text-emeraldDeep tracking-tight">
                {isEn ? (
                  <>
                    Humanity with Trust.
                    <br />
                    <span className="text-ochre">Every Taka</span> Accounted.
                  </>
                ) : (
                  <>
                    বিশ্বাসের সাথে মানবতা।
                    <br />
                    <span className="text-ochre">প্রতিটি টাকার</span> স্বচ্ছ হিসাব।
                  </>
                )}
              </h1>
              <p className="text-base sm:text-[17px] text-muted leading-relaxed">
                {isEn
                  ? "A dedicated community foundation serving Sylhet since 2006. Explore our projects, 20-year history, and open project-wise financial reports."
                  : "২০০৬ সাল থেকে শিক্ষা, বিশুদ্ধ পানি ও জরুরি মানবিক সহায়তায় কাজ করছে আল-ইহসান ফাউন্ডেশন। প্রতিটি প্রকল্পের হিসাব আলাদা পেজে সবার জন্য উন্মুক্ত।"}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emeraldDeep hover:bg-emeraldDark text-white font-semibold text-sm sm:text-base transition shadow-sm"
                >
                  <span>
                    {isEn ? "Explore Projects" : "প্রজেক্ট ও হিসাব দেখুন"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/donate"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-emeraldSoft border border-hairline text-emeraldDeep font-semibold text-sm sm:text-base transition"
                >
                  <FileText className="w-4 h-4 text-ochre" />
                  <span>{isEn ? "Appeal & Donate" : "অনুদান ও আবেদনপত্র"}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="rounded-2xl overflow-hidden border border-hairline shadow-[0_24px_60px_-30px_rgba(15,61,46,0.35)] bg-emeraldDark">
                <img
                  src={ORG_CONFIG.heroImg}
                  alt="আল-ইহসান ফাউন্ডেশনের কার্যক্রম"
                  className="w-full h-auto aspect-[16/9] object-cover max-w-full"
                />
              </div>
              <Link
                href="/transparency"
                className="block mt-4 sm:mt-0 sm:absolute sm:-bottom-7 sm:left-6 sm:right-6 bg-white/95 backdrop-blur-md border border-hairline hover:border-emeraldDeep/40 rounded-2xl p-4 sm:p-5 shadow-lg transition"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-display font-bold uppercase tracking-widest text-muted">
                      ২০২৫–২৬ আর্থিক সারসংক্ষেপ
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 mt-1 tabular">
                      <span className="text-lg sm:text-xl font-bold text-emeraldDeep">
                        {formatBDT(raised)}
                      </span>
                      <span className="text-xs sm:text-sm text-muted">
                        সরাসরি প্রকল্পে ব্যয়:{" "}
                        <strong className="text-ink">৯৪.২%</strong>
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emeraldDeep">
                    পূর্ণাঙ্গ ড্যাশবোর্ড <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Proof Bar */}
      <section className="bg-white border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-hairline">
            <div className="lg:px-6 first:lg:pl-0">
              <div className="text-3xl sm:text-4xl font-bold text-emeraldDeep tabular">
                ২০ বছর
              </div>
              <div className="text-sm text-muted mt-1">
                নিরবচ্ছিন্ন কার্যক্রম (২০০৬–২০২৬)
              </div>
            </div>
            <div className="lg:px-6">
              <div className="text-3xl sm:text-4xl font-bold text-emeraldDeep tabular">
                ৫টি
              </div>
              <div className="text-sm text-muted mt-1">অডিটকৃত প্রধান প্রকল্প</div>
            </div>
            <div className="lg:px-6">
              <div className="text-3xl sm:text-4xl font-bold text-emeraldDeep tabular">
                ১২,৪০০+
              </div>
              <div className="text-sm text-muted mt-1">সরাসরি উপকৃত পরিবার</div>
            </div>
            <div className="lg:px-6">
              <div className="text-3xl sm:text-4xl font-bold text-ochre tabular">
                ১,৮৫০+
              </div>
              <div className="text-sm text-muted mt-1">নিবন্ধিত ও নিয়মিত দাতা</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Pillars */}
      <section className="py-16 sm:py-24 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-xl">
              <div className="eyebrow">OUR FOCUS AREAS</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-emeraldDeep">
                যে তিনটি খাতে আমাদের দীর্ঘমেয়াদি কাজ।
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emeraldDeep hover:text-ochre transition"
            >
              <span>আমাদের গল্প ও ভবিষ্যৎ পরিকল্পনা</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-hairline p-7 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-emeraldSoft flex items-center justify-center">
                <Droplets className="w-5 h-5 text-emeraldDeep" />
              </div>
              <h3 className="text-xl font-bold text-emeraldDeep">
                নিরাপদ পানি ও স্যানিটেশন
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                হাওরাঞ্চল ও বন্যাকবলিত এলাকায় গভীর নলকূপ ও স্থায়ী ফিল্টার স্টেশন স্থাপন।
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-hairline p-7 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-emeraldSoft flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-emeraldDeep" />
              </div>
              <h3 className="text-xl font-bold text-emeraldDeep">
                শিক্ষা ও বৃত্তি সহায়তা
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                গ্রামীণ শিক্ষার্থীদের মাসিক বৃত্তি, বই-খাতা ও ডিজিটাল পাঠাগার নির্মাণ।
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-hairline p-7 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-emeraldSoft flex items-center justify-center">
                <HeartHandshake className="w-5 h-5 text-emeraldDeep" />
              </div>
              <h3 className="text-xl font-bold text-emeraldDeep">
                জরুরি ত্রাণ ও স্বাস্থ্যসেবা
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                শীতবস্ত্র, বন্যায় খাদ্য সহায়তা এবং ভ্রাম্যমাণ চক্ষু ও প্রাথমিক স্বাস্থ্য ক্যাম্প।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 sm:py-24 bg-white border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-xl">
              <div className="eyebrow">FEATURED INITIATIVES</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-emeraldDeep">
                প্রধান প্রকল্পসমূহ।
              </h2>
              <p className="text-sm text-muted">
                যেকোনো প্রজেক্টে ক্লিক করে তার নিজস্ব পেজে দাতার তালিকা, খাতভিত্তিক খরচ ও ডিজিটাল রশিদ দেখুন।
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-paper border border-hairline hover:border-emeraldDeep/40 text-sm font-semibold text-emeraldDeep transition"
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

      {/* Transparency Spotlight Band */}
      <section className="py-16 sm:py-24 bg-emeraldDeep text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#E3BE76]">
              OPEN ACCOUNTABILITY
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              কীভাবে প্রতিটি টাকার হিসাব আমরা উন্মুক্ত রাখি।
            </h2>
            <p className="text-sm sm:text-base text-[#C7DBD0] leading-relaxed">
              প্রতিটি অনুদানের বিপরীতে সিরিয়াল নম্বরসহ ডিজিটাল মানি রশিদ তৈরি হয়, আর খরচের প্রতিটি খাতে মেমো সংযুক্ত থাকে। দাতার গোপনীয়তা রক্ষার জন্য রয়েছে পাবলিক ও কমিটি অ্যাডমিন ভিউ।
            </p>
            <Link
              href="/transparency"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E3BE76] hover:bg-[#D5AE61] text-emeraldDark font-bold text-sm transition"
            >
              <span>স্বচ্ছ হিসাব ড্যাশবোর্ড খুলুন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 grid sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white/8 border border-white/15 p-5">
              <div className="text-2xl sm:text-3xl font-bold text-[#E3BE76] tabular">
                ৯৪.২%
              </div>
              <div className="text-xs text-[#C7DBD0] mt-1.5">
                সরাসরি প্রকল্পে ব্যয় অনুপাত
              </div>
            </div>
            <div className="rounded-2xl bg-white/8 border border-white/15 p-5">
              <div className="text-2xl sm:text-3xl font-bold text-white tabular">
                ৫.৮%
              </div>
              <div className="text-xs text-[#C7DBD0] mt-1.5">
                সর্বনিম্ন প্রশাসনিক ব্যয়
              </div>
            </div>
            <div className="rounded-2xl bg-white/8 border border-white/15 p-5">
              <div className="text-2xl sm:text-3xl font-bold text-[#A9DFBF] tabular">
                ১০০%
              </div>
              <div className="text-xs text-[#C7DBD0] mt-1.5">
                ডিজিটাল রশিদ ও মেমো
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Quick Links */}
      <section className="py-16 sm:py-20 bg-paper border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <Link
            href="/archive"
            className="editorial-card rounded-2xl p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-2">
              <div className="eyebrow">2006–2026 TIMELINE</div>
              <h3 className="text-2xl font-bold text-emeraldDeep">
                ২০ বছরের কাজের আর্কাইভ
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                প্রতিষ্ঠার পর থেকে বছরভিত্তিক উল্লেখযোগ্য কাজ ও আনুমানিক বাজেটের সংক্ষিপ্ত ইতিহাস দেখুন।
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emeraldDeep">
              টাইমলাইন দেখুন <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <Link
            href="/committee"
            className="editorial-card rounded-2xl p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-2">
              <div className="eyebrow">GOVERNANCE &amp; TEAM</div>
              <h3 className="text-2xl font-bold text-emeraldDeep">
                কার্যনির্বাহী কমিটি ও টিম
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                যাঁদের নেতৃত্বে, পরামর্শে এবং স্বেচ্ছাশ্রমে আল-ইহসান ফাউন্ডেশন পরিচালিত হচ্ছে।
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emeraldDeep">
              কমিটি দেখুন <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Quick Donation Widget */}
      <section className="py-16 sm:py-20 bg-white border-b border-hairline">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-paper border border-hairline p-6 sm:p-10 shadow-sm">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="eyebrow">QUICK CONTRIBUTION</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-emeraldDeep leading-tight">
                  সহজে আপনার অনুদানের ধরন বেছে নিন।
                </h2>
                <p className="text-sm text-muted leading-relaxed">
                  যাকাত, সাদাকায়ে জারিয়া বা সাধারণ তহবিল আলাদাভাবে সংরক্ষিত হয়। দেশ ও প্রবাসের দাতাদের জন্য রয়েছে{" "}
                  <strong className="text-ink">BDT / USD</strong> হিসাবের সুবিধা।
                </p>
                <div className="text-[11px] text-muted pt-1">
                  প্রোটোটাইপ নোট: এখানে পরিমাণ নির্বাচন করলে পেমেন্ট ও রশিদ নির্দেশনা পেজে নিয়ে যাবে।
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-hairline p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex p-1 rounded-xl bg-paper border border-hairline">
                    <button
                      type="button"
                      onClick={() => setQuickFreq("once")}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                        quickFreq === "once"
                          ? "bg-emeraldDeep text-white"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      এককালীন
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuickFreq("monthly")}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                        quickFreq === "monthly"
                          ? "bg-emeraldDeep text-white"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      মাসিক নিয়মিত
                    </button>
                  </div>
                  <div className="inline-flex p-1 rounded-xl bg-paper border border-hairline font-display">
                    <button
                      type="button"
                      onClick={() => {
                        setQuickCurrency("BDT");
                        setQuickAmount(PRESET_AMOUNTS.BDT[1]);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                        quickCurrency === "BDT"
                          ? "bg-ochre text-white"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      BDT (৳)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setQuickCurrency("USD");
                        setQuickAmount(PRESET_AMOUNTS.USD[1]);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                        quickCurrency === "USD"
                          ? "bg-ochre text-white"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      USD ($)
                    </button>
                  </div>
                </div>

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
                    className="styled-select w-full rounded-xl border border-hairline bg-paper px-3.5 py-2.5 text-base sm:text-sm font-medium focus:outline-none focus:border-emeraldDeep"
                  >
                    {FUND_OPTIONS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PRESET_AMOUNTS[quickCurrency].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setQuickAmount(amt)}
                      className={`py-2.5 rounded-xl border text-sm font-bold tabular transition ${
                        quickAmount === amt
                          ? "bg-emeraldSoft border-emeraldDeep text-emeraldDeep"
                          : "bg-white border-hairline text-ink hover:border-emeraldDeep/40"
                      }`}
                    >
                      {quickCurrency === "BDT"
                        ? "৳ " + amt.toLocaleString("en-IN")
                        : "$ " + amt}
                    </button>
                  ))}
                </div>

                <Link
                  href="/donate"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-emeraldDeep hover:bg-emeraldDark text-white font-semibold text-sm transition"
                >
                  <span>
                    {quickFund}-এ {quickFreq === "monthly" ? "মাসিক " : ""}
                    {quickCurrency === "BDT"
                      ? "৳ " + quickAmount.toLocaleString("en-IN")
                      : "$ " + quickAmount}{" "}
                    সহায়তার তথ্য দেখুন
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="py-16 sm:py-20 bg-paper border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 max-w-2xl mb-10">
            <div className="eyebrow">GET INVOLVED</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-emeraldDeep">
              শুধু অনুদান নয়—আপনিও যুক্ত হতে পারেন।
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Link
              href="/donate"
              className="editorial-card rounded-2xl p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-emeraldSoft flex items-center justify-center">
                  <CalendarHeart className="w-5 h-5 text-emeraldDeep" />
                </div>
                <h3 className="text-xl font-bold text-emeraldDeep">নিয়মিত দাতা</h3>
                <p className="text-sm text-muted leading-relaxed">
                  মাসিক ছোট্ট একটি অঙ্ক দিয়ে শিক্ষা বৃত্তি ও চলমান প্রকল্পগুলোকে সচল রাখুন।
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emeraldDeep">
                শুরু করুন <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              href="/committee"
              className="editorial-card rounded-2xl p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-emeraldSoft flex items-center justify-center">
                  <Award className="w-5 h-5 text-emeraldDeep" />
                </div>
                <h3 className="text-xl font-bold text-emeraldDeep">
                  আজীবন ও দাতা সদস্য
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  স্থায়ী অবকাঠামো ও দীর্ঘমেয়াদি পরিকল্পনায় পরামর্শ ও তহবিল দিয়ে অংশীদার হোন।
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emeraldDeep">
                কমিটির সাথে যোগাযোগ <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              href="/committee"
              className="editorial-card rounded-2xl p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-emeraldSoft flex items-center justify-center">
                  <Users className="w-5 h-5 text-emeraldDeep" />
                </div>
                <h3 className="text-xl font-bold text-emeraldDeep">
                  স্বেচ্ছাসেবক দল
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  মাঠপর্যায়ে ত্রাণ বিতরণ, জরিপ ও স্বচ্ছ হিসাব সংরক্ষণে আমাদের সাথে কাজ করুন।
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emeraldDeep">
                টিম দেখুন <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Compact FAQ Accordion */}
      <section className="py-16 sm:py-20 bg-white border-b border-hairline">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <div className="eyebrow">FREQUENTLY ASKED</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-emeraldDeep">
              সচরাচর জিজ্ঞাসিত প্রশ্ন
            </h2>
          </div>
          <div className="divide-y divide-hairline border-y border-hairline">
            {HOME_FAQS.map((f, idx) => {
              const isOpen = !!openFaqIdx[idx];
              return (
                <div key={f.q}>
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-semibold text-emeraldDeep text-sm sm:text-base">
                      {f.q}
                    </span>
                    <span
                      className="text-xl font-normal text-ochre shrink-0 transition-transform duration-200"
                      style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-muted leading-relaxed">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Quiet CTA */}
      <section className="py-16 sm:py-24 bg-paper text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-5">
          <div className="eyebrow">JOIN THE MISSION</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-emeraldDeep">
            পরবর্তী মানবিক উদ্যোগে যুক্ত হোন।
          </h2>
          <p className="text-sm sm:text-base text-muted">
            যেকোনো চলমান প্রকল্পে সরাসরি সহায়তা পাঠান অথবা অফিসিয়াল চাঁদার আবেদনপত্র তৈরি করে শেয়ার করুন।
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emeraldDeep hover:bg-emeraldDark text-white font-semibold transition"
            >
              অনুদান ও আবেদনপত্র
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-paper border border-hairline text-emeraldDeep font-semibold hover:bg-emeraldSoft transition"
            >
              সব প্রজেক্ট দেখুন
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
