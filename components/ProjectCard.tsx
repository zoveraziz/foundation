import Link from "next/link";
import { ArrowRight, BookOpen, Layers, Stethoscope } from "lucide-react";
import type { Project } from "@/lib/types";
import { formatBDT } from "@/lib/utils";

function ProjectIcon({ name, className }: { name?: string; className?: string }) {
  if (name === "stethoscope") return <Stethoscope className={className} />;
  if (name === "book-open") return <BookOpen className={className} />;
  return <Layers className={className} />;
}

export default function ProjectCard({ project }: { project: Project }) {
  const pct = Math.min(
    100,
    Math.round((project.raised / Math.max(1, project.target)) * 100)
  );

  return (
    <article className="editorial-card rounded-2xl overflow-hidden flex flex-col justify-between fade-in">
      <div>
        <Link
          href={`/projects/${project.id}`}
          className="block relative overflow-hidden bg-emeraldDark"
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover max-w-full"
            />
          ) : (
            <div className="w-full h-48 bg-gradient-to-br from-emeraldDeep to-[#1D5E48] flex flex-col items-center justify-center text-white p-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-white/12 border border-white/15 flex items-center justify-center mb-3">
                <ProjectIcon name={project.icon} className="w-6 h-6 text-[#E3BE76]" />
              </div>
              <div className="text-xs font-display uppercase tracking-widest text-[#C7DBD0]">
                {project.category}
              </div>
            </div>
          )}
          <span className="absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/95 text-emeraldDeep shadow-sm">
            {project.statusLabel}
          </span>
          <span className="absolute top-3 right-3 text-[11px] font-display font-semibold px-2.5 py-1 rounded-full bg-emeraldDark/85 text-white">
            {project.year}
          </span>
        </Link>

        <div className="p-5 sm:p-6 space-y-4">
          <div>
            <div className="text-[11px] font-display font-semibold uppercase tracking-wider text-ochre">
              {project.category}
            </div>
            <Link
              href={`/projects/${project.id}`}
              className="block text-lg sm:text-xl font-bold text-emeraldDeep hover:text-ochre transition mt-1 leading-snug"
            >
              {project.title}
            </Link>
            <p className="text-sm text-muted mt-2 leading-relaxed line-clamp-2">
              {project.summary}
            </p>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="flex items-baseline justify-between text-xs tabular">
              <span className="font-semibold text-emeraldDeep">
                সংগৃহীত: {formatBDT(project.raised)}
              </span>
              <span className="font-bold text-ochre">{pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#EAE6DE] overflow-hidden">
              <div
                className="h-full rounded-full bg-emeraldDeep"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-muted tabular">
              <span>লক্ষ্য: {formatBDT(project.target)}</span>
              <span>ব্যয়: {formatBDT(project.spent)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-hairline/70 flex items-center justify-between">
        <span className="text-xs font-medium text-muted">
          {project.beneficiaries}
        </span>
        <Link
          href={`/projects/${project.id}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-emeraldDeep hover:text-ochre transition"
        >
          <span>হিসাব ও বিবরণ</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
