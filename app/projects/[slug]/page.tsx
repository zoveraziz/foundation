import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProjectDetailClient from "@/components/ProjectDetailClient";
import { PROJECTS } from "@/lib/data";
import { getProjectBySlug } from "@/lib/utils";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <>
        <PageHeader
          eyebrow="NOT FOUND"
          title="প্রজেক্টটি পাওয়া যায়নি।"
          subtitle="অনুগ্রহ করে প্রজেক্ট তালিকা থেকে আবার নির্বাচন করুন।"
        />
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Link
            href="/projects"
            className="inline-block px-5 py-2.5 rounded-full bg-navy hover:bg-navyMid text-white text-sm font-bold transition"
          >
            ← সব প্রজেক্টে ফিরে যান
          </Link>
        </div>
      </>
    );
  }

  return <ProjectDetailClient project={project} />;
}
