import Link from "next/link";

export default function TopUtilityBar() {
  return (
    <div className="bg-emeraldDark text-[#D7E4DD] text-[11px] sm:text-xs py-2 px-4 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E3BE76]" />
          <span>
            প্রোটোটাইপ ডেমো: এখানে প্রদর্শিত ফাউন্ডেশনের নাম ও হিসাব নমুনা হিসেবে ব্যবহৃত।
          </span>
        </div>
        <div className="flex items-center gap-4 font-display">
          <span>REG: SYL-2006-4812</span>
          <Link
            href="/transparency"
            className="underline decoration-[#E3BE76]/70 underline-offset-4 hover:text-white transition"
          >
            অডিট রিপোর্ট
          </Link>
        </div>
      </div>
    </div>
  );
}
