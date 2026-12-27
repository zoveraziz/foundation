import Link from "next/link";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300 mt-auto">
      <div className="h-1 w-full bg-gradient-to-r from-teal via-amber to-navyMid" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
                <BrandLogo className="w-5 h-5" detailed={false} />
              </div>
              <div>
                <div className="text-white font-bold text-lg">
                  আল-ইহসান ফাউন্ডেশন
                </div>
                <div className="text-[11px] font-display tracking-widest uppercase text-[#FBBF24]">
                  Al-Ihsan Foundation · Est. 2006
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-md text-slate-300">
              সিলেটভিত্তিক একটি অলাভজনক ও সম্পূর্ণ স্বচ্ছ সামাজিক উন্নয়ন সংস্থা। প্রতিটি পেজ ও প্রজেক্ট Next.js App Router-এ আলাদা রাউট হিসেবে সাজানো হয়েছে।
            </p>
            <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBBF24]" />
                প্রোটোটাইপ ডেমো: এখানে প্রদর্শিত হিসাব নমুনা হিসেবে ব্যবহৃত।
              </span>
              <span className="font-display font-semibold text-white">
                REG: SYL-2006-4812
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-display font-bold uppercase tracking-widest text-white">
              পেজসমূহ
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#FBBF24] transition">
                  আমাদের পরিচিতি
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#FBBF24] transition">
                  প্রজেক্টসমূহ
                </Link>
              </li>
              <li>
                <Link href="/donors" className="hover:text-[#FBBF24] transition">
                  দাতাবৃন্দ ও দেশভিত্তিক অবদান
                </Link>
              </li>
              <li>
                <Link
                  href="/transparency"
                  className="hover:text-[#FBBF24] transition"
                >
                  আর্থিক স্বচ্ছতা
                </Link>
              </li>
              <li>
                <Link href="/archive" className="hover:text-[#FBBF24] transition">
                  ২০ বছরের আর্কাইভ
                </Link>
              </li>
              <li>
                <Link
                  href="/committee"
                  className="hover:text-[#FBBF24] transition"
                >
                  কমিটি ও টিম
                </Link>
              </li>
              <li>
                <Link href="/donate" className="hover:text-[#FBBF24] transition">
                  অনুদান ও আবেদনপত্র
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-display font-bold uppercase tracking-widest text-white">
              যোগাযোগ
            </div>
            <ul className="space-y-2 text-sm">
              <li>হাউস ১২, রোড ৪, সুবিদবাজার, সিলেট</li>
              <li className="font-display">info@alihsanfoundation.org</li>
              <li className="font-display">+880 1700-000000 (ডেমো)</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>© ২০২৬ আল-ইহসান ফাউন্ডেশন। Next.js ওয়েব পোর্টাল (নমুনা ডেটা)।</div>
          <div className="font-display">
            Routes: / · /about · /projects · /projects/[slug] · /donors · /transparency · /archive · /committee · /donate
          </div>
        </div>
      </div>
    </footer>
  );
}
