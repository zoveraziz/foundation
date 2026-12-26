"use client";

import { useState } from "react";
import { ORG_CONFIG, PROJECTS } from "@/lib/data";
import { buildAppealLetter } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

export default function DonateClient({
  initialProjectId,
}: {
  initialProjectId?: string;
}) {
  const { copyText, selectedAppealProjectId, setSelectedAppealProjectId } =
    useApp();

  const resolvedInitial =
    PROJECTS.find((x) => x.id === initialProjectId)?.id ||
    PROJECTS.find((x) => x.id === selectedAppealProjectId)?.id ||
    PROJECTS[0].id;

  const [projectId, setProjectId] = useState<string>(resolvedInitial);
  const [letterText, setLetterText] = useState<string>(() => {
    const p = PROJECTS.find((x) => x.id === resolvedInitial) || PROJECTS[0];
    return buildAppealLetter(p);
  });

  const handleProjectChange = (nextId: string) => {
    setProjectId(nextId);
    setSelectedAppealProjectId(nextId);
    const p = PROJECTS.find((x) => x.id === nextId) || PROJECTS[0];
    setLetterText(buildAppealLetter(p));
  };

  const channels = [
    { label: "bKash (মার্চেন্ট/পার্সোনাল ডেমো)", val: ORG_CONFIG.bkash },
    { label: "Nagad (ডেমো)", val: ORG_CONFIG.nagad },
    { label: ORG_CONFIG.bankName, val: ORG_CONFIG.bankAcc },
  ];

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-hairline p-6 sm:p-7 space-y-5">
          <div>
            <div className="eyebrow">PAYMENT CHANNELS</div>
            <h2 className="text-xl font-bold text-emeraldDeep mt-1">
              অনুদান পাঠানোর মাধ্যম
            </h2>
            <p className="text-xs text-muted mt-1">
              পাঠানোর পর রেফারেন্সসহ জানালেই ডিজিটাল মানি রশিদ দেওয়া হবে। (ডেমো নম্বর)
            </p>
          </div>
          <div className="space-y-3">
            {channels.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 rounded-xl bg-paper border border-hairline px-4 py-3"
              >
                <div>
                  <div className="text-xs text-muted">{item.label}</div>
                  <div className="font-display font-bold text-emeraldDeep mt-0.5">
                    {item.val}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(item.val, "নম্বর কপি করা হয়েছে")}
                  className="px-3 py-1.5 rounded-lg bg-white border border-hairline hover:bg-emeraldSoft text-xs font-semibold text-emeraldDeep"
                >
                  কপি
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-hairline p-6 sm:p-7 space-y-4">
          <div>
            <div className="eyebrow">DIGITAL APPEAL LETTER</div>
            <h2 className="text-xl font-bold text-emeraldDeep mt-1">
              প্রজেক্টভিত্তিক আবেদনপত্র জেনারেটর
            </h2>
          </div>
          <div>
            <label
              className="block text-xs font-semibold text-muted mb-1.5"
              htmlFor="appealSelect"
            >
              কোন প্রজেক্টের জন্য আবেদনপত্র?
            </label>
            <select
              id="appealSelect"
              value={projectId}
              onChange={(e) => handleProjectChange(e.target.value)}
              className="styled-select w-full rounded-xl border border-hairline bg-paper px-4 py-2.5 text-base sm:text-sm font-medium focus:outline-none focus:border-emeraldDeep"
            >
              {PROJECTS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
          <textarea
            rows={10}
            value={letterText}
            onChange={(e) => setLetterText(e.target.value)}
            className="w-full rounded-xl border border-hairline bg-paper p-4 text-sm leading-relaxed focus:outline-none focus:border-emeraldDeep"
          />
          <button
            type="button"
            onClick={() => copyText(letterText, "আবেদনপত্র কপি করা হয়েছে")}
            className="w-full py-3.5 rounded-xl bg-emeraldDeep hover:bg-emeraldDark text-white font-semibold text-sm transition"
          >
            আবেদনপত্র কপি করুন (WhatsApp / Facebook-এ শেয়ারের জন্য)
          </button>
        </div>
      </div>
    </section>
  );
}
