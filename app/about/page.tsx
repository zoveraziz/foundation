import PageHeader from "@/components/PageHeader";
import { ORG_CONFIG } from "@/lib/data";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="OUR IDENTITY & PURPOSE"
        title="একটি ছোট উদ্যোগ থেকে দুই দশকের আস্থা।"
        subtitle="আল-ইহসান ফাউন্ডেশনের শুরু হওয়ার গল্প, লক্ষ্য-উদ্দেশ্য, আইনি নিবন্ধন এবং আগামী ৫ বছরের কর্মপরিকল্পনা।"
      />

      <section className="py-14 sm:py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="eyebrow">ORIGIN STORY · 2006</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy">
                সাতজন বন্ধুর টিফিনের টাকা থেকে শুরু।
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                ২০০৬ সালের শীতে সিলেটের সুবিদবাজার এলাকার সাতজন কলেজ শিক্ষার্থী নিজেদের হাতখরচ বাঁচিয়ে ৪০টি পরিবারে কম্বল ও শীতবস্ত্র বিতরণ করেন। পরের বছরই স্থানীয় গণ্যমান্য ব্যক্তিদের পরামর্শে “আল-ইহসান ফাউন্ডেশন” নিবন্ধিত হয়ে শিক্ষা, নিরাপদ পানি ও জরুরি ত্রাণ কার্যক্রম নিয়মিতভাবে শুরু করে।
              </p>
              <div className="grid grid-cols-3 gap-3 pt-3">
                <div className="rounded-xl bg-white border border-line p-4 shadow-sm">
                  <div className="font-extrabold text-navy text-lg">২০০৬</div>
                  <div className="text-xs text-muted">যাত্রা শুরু</div>
                </div>
                <div className="rounded-xl bg-white border border-line p-4 shadow-sm">
                  <div className="font-extrabold text-teal text-lg">২০০৯</div>
                  <div className="text-xs text-muted">নিবন্ধন সম্পন্ন</div>
                </div>
                <div className="rounded-xl bg-white border border-line p-4 shadow-sm">
                  <div className="font-extrabold text-amberDark text-lg">
                    ২০১৮
                  </div>
                  <div className="text-xs text-muted">ডিজিটাল লেজার</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-line shadow-lg">
                <img
                  src={ORG_CONFIG.heroImg}
                  alt="আল-ইহসান ফাউন্ডেশনের স্বেচ্ছাসেবক দল"
                  className="w-full h-auto aspect-[16/9] object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-line border-t-4 border-t-teal p-7 space-y-3 shadow-sm">
              <div className="eyebrow">MISSION</div>
              <h3 className="text-xl font-bold text-navy">লক্ষ্য</h3>
              <p className="text-sm text-muted leading-relaxed">
                সুবিধাবঞ্চিত মানুষের মৌলিক চাহিদা পূরণে মর্যাদাপূর্ণ, দীর্ঘস্থায়ী এবং সম্পূর্ণ স্বচ্ছ সামাজিক উদ্যোগ বাস্তবায়ন করা।
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-line border-t-4 border-t-navy p-7 space-y-3 shadow-sm">
              <div className="eyebrow">VISION</div>
              <h3 className="text-xl font-bold text-navy">উদ্দেশ্য ও স্বপ্ন</h3>
              <p className="text-sm text-muted leading-relaxed">
                এমন একটি সমাজ গড়া যেখানে প্রতিটি মানবিক তহবিলের ওপর মানুষের পূর্ণ আস্থা থাকবে এবং কোনো শিশু শিক্ষার সুযোগ থেকে বঞ্চিত হবে না।
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-line border-t-4 border-t-amber p-7 space-y-3 shadow-sm">
              <div className="eyebrow">GOVERNANCE</div>
              <h3 className="text-xl font-bold text-navy">স্বচ্ছতার নীতি</h3>
              <p className="text-sm text-muted leading-relaxed">
                প্রতিটি প্রজেক্টে ন্যূনতম ৯২% সরাসরি মাঠপর্যায়ে ব্যয়, দ্বিস্তরীয় অডিট এবং দাতার জন্য তাৎক্ষণিক ডিজিটাল রশিদ নিশ্চিত করা।
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-line p-7 sm:p-10 space-y-6 shadow-sm">
            <div>
              <div className="eyebrow">ROADMAP 2026–2030</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy mt-1">
                ভবিষ্যৎ কাজের পরিকল্পনা
              </h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-canvas border border-line border-l-4 border-l-teal p-5">
                <div className="font-display font-bold text-teal text-sm">
                  ২০২৬
                </div>
                <h4 className="font-bold text-navy mt-1">
                  ৫০টি গভীর নলকূপ ও ফিল্টার
                </h4>
                <p className="text-xs text-muted mt-1.5 leading-relaxed">
                  সুনামগঞ্জ ও সিলেটের হাওরাঞ্চলে বন্যাসহনশীল পানীয় জলের স্থায়ী উৎস।
                </p>
              </div>
              <div className="rounded-2xl bg-canvas border border-line border-l-4 border-l-navy p-5">
                <div className="font-display font-bold text-navy text-sm">
                  ২০২৭
                </div>
                <h4 className="font-bold text-navy mt-1">
                  ২টি কমিউনিটি ডিজিটাল লাইব্রেরি
                </h4>
                <p className="text-xs text-muted mt-1.5 leading-relaxed">
                  গ্রামীণ শিক্ষার্থীদের জন্য আধুনিক বই ও কম্পিউটার লার্নিং কর্নার।
                </p>
              </div>
              <div className="rounded-2xl bg-canvas border border-line border-l-4 border-l-amber p-5">
                <div className="font-display font-bold text-amberDark text-sm">
                  ২০৩০
                </div>
                <h4 className="font-bold text-navy mt-1">
                  স্থায়ী স্বাস্থ্য ও চক্ষু কেন্দ্র
                </h4>
                <p className="text-xs text-muted mt-1.5 leading-relaxed">
                  বিনামূল্যে প্রাথমিক চিকিৎসা ও নিয়মিত ছানি অপারেশন সেবা।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
