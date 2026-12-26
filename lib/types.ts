export type Lang = "bn" | "en";
export type ViewMode = "public" | "admin";
export type ProjectStatus = "ongoing" | "completed" | "planned";
export type Currency = "BDT" | "USD";
export type DonationFreq = "once" | "monthly";
export type TeamGroup = "executive" | "advisory" | "volunteer";

export interface OrgConfig {
  nameBn: string;
  nameEn: string;
  established: number;
  cityBn: string;
  bkash: string;
  nagad: string;
  bankName: string;
  bankAcc: string;
  heroImg: string;
}

export interface NavLabels {
  home: string;
  about: string;
  projects: string;
  donors: string;
  transparency: string;
  archive: string;
  committee: string;
  btn_donate: string;
}

export interface DonorRecord {
  receipt: string;
  name: string;
  country: string;
  phone: string;
  method: string;
  amount: number;
  collector: string;
  anonymous: boolean;
  date: string;
}

export interface DonorWithProject extends DonorRecord {
  projectId: string;
  projectTitle: string;
}

export interface ExpenseItem {
  item: string;
  vendor: string;
  memo: string;
  amount: number;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  status: ProjectStatus;
  statusLabel: string;
  year: string;
  location: string;
  image: string;
  icon?: string;
  target: number;
  raised: number;
  spent: number;
  beneficiaries: string;
  featured: boolean;
  summary: string;
  donors: DonorRecord[];
  expenses: ExpenseItem[];
}

export interface TimelineItem {
  era: string;
  year: string;
  title: string;
  budget: string;
  desc: string;
}

export interface TeamMember {
  group: TeamGroup;
  initials: string;
  name: string;
  role: string;
  note: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface FieldUpdate {
  date: string;
  phase: string;
  location: string;
  gps: string;
  note: string;
}
