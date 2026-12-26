import { ORG_CONFIG, PROJECTS } from "./data";
import type { DonorWithProject, Project } from "./types";

export function formatBDT(n: number): string {
  return "৳ " + Number(n || 0).toLocaleString("en-IN");
}

export function maskPhone(p: string): string {
  if (!p || p.length < 7) return "সুরক্ষিত";
  return p.slice(0, 4) + "•••" + p.slice(-2);
}

export function getTotals(): { raised: number; spent: number; balance: number } {
  const raised = PROJECTS.reduce((s, p) => s + p.raised, 0);
  const spent = PROJECTS.reduce((s, p) => s + p.spent, 0);
  return { raised, spent, balance: Math.max(0, raised - spent) };
}

export function getAllDonors(): DonorWithProject[] {
  return PROJECTS.flatMap((p) =>
    p.donors.map((d) => ({
      ...d,
      projectId: p.id,
      projectTitle: p.title,
    }))
  );
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.id === slug);
}

export function buildAppealLetter(p: Project): string {
  return `বিসমিল্লাহির রাহমানির রাহিম\n\nসম্মানিত সুহৃদ,\nআসসালামু আলাইকুম। ${ORG_CONFIG.nameBn} (${ORG_CONFIG.established} সাল থেকে পরিচালিত) বর্তমানে “${p.title}” শীর্ষক একটি মানবিক উদ্যোগ বাস্তবায়ন করছে।\n\nএলাকা: ${p.location}\nলক্ষ্যমাত্রা: ${formatBDT(p.target)}\nএ পর্যন্ত সংগৃহীত: ${formatBDT(p.raised)}\nউপকারভোগী: ${p.beneficiaries}\n\nআমাদের প্রতিটি আয় ও ব্যয় অনলাইনে সবার জন্য উন্মুক্ত। আপনার সামর্থ্য অনুযায়ী সহায়তা পাঠিয়ে এই মহৎ কাজে শরিক হওয়ার বিনীত অনুরোধ জানাচ্ছি।\n\nঅনুদান মাধ্যম: bKash ${ORG_CONFIG.bkash} | Nagad ${ORG_CONFIG.nagad}\n— ${ORG_CONFIG.nameBn}, ${ORG_CONFIG.cityBn}`;
}
