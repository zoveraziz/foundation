import PageHeader from "@/components/PageHeader";
import CommitteeClient from "@/components/CommitteeClient";

export default function CommitteePage() {
  return (
    <>
      <PageHeader
        eyebrow="GOVERNANCE & LEADERSHIP"
        title="যাঁদের নেতৃত্বে আল-ইহসান ফাউন্ডেশন।"
        subtitle="নির্বাচিত কার্যনির্বাহী কমিটি, উপদেষ্টা পরিষদ এবং মাঠপর্যায়ের স্বেচ্ছাসেবক দল।"
      />
      <CommitteeClient />
    </>
  );
}
