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
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGroup(g.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold border transition ${
                activeGroup === g.id
                  ? "bg-emeraldDeep text-white border-emeraldDeep"
                  : "bg-white text-muted border-hairline hover:text-emeraldDeep"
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
              className="bg-white rounded-2xl border border-hairline p-6 text-center space-y-3 fade-in"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emeraldSoft border border-emeraldDeep/15 flex items-center justify-center text-emeraldDeep font-bold text-lg">
                {m.initials}
              </div>
              <div>
                <h3 className="font-bold text-emeraldDeep text-base">
                  {m.name}
                </h3>
                <div className="text-xs font-semibold text-ochre mt-0.5">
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
