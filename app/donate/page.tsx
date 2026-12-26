import PageHeader from "@/components/PageHeader";
import DonateClient from "@/components/DonateClient";

export default async function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string }>;
}) {
  const sp = await searchParams;
  return (
    <>
      <PageHeader
        eyebrow="CONTRIBUTE & SHARE"
        title="অনুদান ও ডিজিটাল আবেদনপত্র।"
        subtitle="সরাসরি সহায়তা পাঠানোর মাধ্যম এবং যেকোনো প্রজেক্টের জন্য তাৎক্ষণিক আনুষ্ঠানিক চাঁদা/তহবিল সংগ্রহের আবেদনপত্র তৈরি করুন।"
      />
      <DonateClient initialProjectId={sp.project} />
    </>
  );
}
