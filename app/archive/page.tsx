import PageHeader from "@/components/PageHeader";
import ArchiveClient from "@/components/ArchiveClient";

export default function ArchivePage() {
  return (
    <>
      <PageHeader
        eyebrow="20-YEAR ARCHIVE"
        title="২০ বছরের কাজের সংক্ষিপ্ত আর্কাইভ।"
        subtitle="পুরোনো বছরের প্রতিটি খুচরা রশিদ তোলার প্রয়োজন নেই—সংক্ষিপ্ত বাজেট ও ফলাফল দিয়েই প্রতিষ্ঠানের দীর্ঘ ইতিহাস এখানে সংরক্ষিত।"
      />
      <ArchiveClient />
    </>
  );
}
