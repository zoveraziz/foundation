import PageHeader from "@/components/PageHeader";
import ProjectsDirectory from "@/components/ProjectsDirectory";

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="PROJECT DIRECTORY"
        title="সব প্রজেক্ট ও তহবিল অগ্রগতি।"
        subtitle="যেকোনো প্রজেক্টে ক্লিক করলে আলাদা ডেডিকেটেড পেজে দাতার তালিকা, খাতভিত্তিক খরচ, মেমো ও ডিজিটাল রশিদ খুলবে।"
      />
      <ProjectsDirectory />
    </>
  );
}
