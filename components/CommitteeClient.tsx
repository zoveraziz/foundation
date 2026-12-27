"use client";

import { useState } from "react";
import { TEAM_MEMBERS } from "@/lib/data";
import type { TeamGroup } from "@/lib/types";

const GROUPS: { id: TeamGroup; label: string }[] = [
  { id: "executive", label: "কার্যনির্বাহী কমিটি" },
  { id: "advisory", label: "উপদেষ্টা পরিষদ" },
  { id: "volunteer", label: "স্বেচ্ছাসেবক দল" },
];

export default function CommitteeClient() {
  const [activeGroup, setActiveGroup] = useState<TeamGroup>("executive");

  const members = TEAM_MEMBERS.filter((m) => m.group === activeGroup);

  return (
    <section className="py-12 sm:py-16 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGroup(g.id)}
              className={`px-4 py-2 rounded-full text-sm font-bold border transition ${
                activeGroup === g.id
                  ? "bg-navy text-white border-navy shadow-sm"
                  : "bg-white text-muted border-line hover:text-navy hover:border-navy/30"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {members.map((m) => (
            <div
              key={`${m.group}-${m.name}`}
              className="bg-white rounded-2xl border border-line p-6 text-center space-y-3 shadow-sm hover:shadow-md transition fade-in"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-navy to-navyMid text-white flex items-center justify-center font-bold text-lg shadow-sm">
                {m.initials}
              </div>
              <div>
                <h3 className="font-bold text-navy text-base">{m.name}</h3>
                <div className="text-xs font-bold text-amberDark mt-0.5">
                  {m.role}
                </div>
              </div>
              <p className="text-xs text-muted">{m.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
