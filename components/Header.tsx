"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, HeartHandshake, Menu, X } from "lucide-react";
import { NAV_LABELS, ORG_CONFIG } from "@/lib/data";
import { useApp } from "@/context/AppContext";
import BrandLogo from "./BrandLogo";

const NAV_ITEMS = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "projects", href: "/projects" },
  { key: "donors", href: "/donors" },
  { key: "transparency", href: "/transparency" },
  { key: "archive", href: "/archive" },
  { key: "committee", href: "/committee" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const { lang, toggleLang } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const labels = NAV_LABELS[lang];

  const isActive = (key: string, href: string) => {
    if (key === "projects") {
      return pathname === "/projects" || pathname.startsWith("/projects/");
    }
    return pathname === href;
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        mobileOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setMobileOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
    }
    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-md border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-emeraldDeep flex items-center justify-center shrink-0 shadow-sm">
            <BrandLogo className="w-6 h-6" detailed />
          </div>
          <div className="leading-tight">
            <div className="text-[17px] font-bold text-emeraldDeep tracking-tight">
              {lang === "bn" ? ORG_CONFIG.nameBn : ORG_CONFIG.nameEn}
            </div>
            <div className="text-[11px] font-display font-medium text-muted tracking-wider uppercase">
              Est. 2006 · Sylhet
            </div>
          </div>
        </Link>

        {/* Desktop Route Nav */}
        <nav
          className="hidden lg:flex items-center gap-6 text-sm font-semibold text-muted"
          aria-label="প্রধান নেভিগেশন"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`py-1 border-b-2 border-transparent hover:text-emeraldDeep transition whitespace-nowrap ${
                isActive(item.key, item.href) ? "nav-link-active" : ""
              }`}
            >
              {labels[item.key]}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            className="px-3 py-1.5 rounded-lg border border-hairline bg-white hover:bg-emeraldSoft text-xs font-display font-semibold text-emeraldDeep transition"
            aria-label="ভাষা পরিবর্তন"
          >
            {lang === "bn" ? "EN" : "বাং"}
          </button>
          <Link
            href="/donate"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emeraldDeep hover:bg-emeraldDark text-white text-sm font-semibold transition shadow-sm whitespace-nowrap"
          >
            <HeartHandshake className="w-4 h-4 text-[#E3BE76]" />
            <span>{labels.btn_donate}</span>
          </Link>
          <button
            ref={btnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-hairline bg-white text-emeraldDeep"
            aria-label="মেনু খুলুন"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Route Drawer */}
      {mobileOpen && (
        <div
          ref={menuRef}
          className="lg:hidden border-t border-hairline bg-white/98 backdrop-blur-lg shadow-xl px-4 py-4 space-y-1.5 max-h-[82vh] overflow-y-auto fade-in"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] font-semibold text-ink hover:bg-paper transition ${
                isActive(item.key, item.href) ? "mobile-nav-active" : ""
              }`}
            >
              <span>{labels[item.key]}</span>
              <ChevronRight className="w-4 h-4 text-muted" />
            </Link>
          ))}
          <div className="pt-2.5 mt-2 border-t border-hairline">
            <Link
              href="/donate"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-emeraldDeep hover:bg-emeraldDark text-white text-sm font-semibold shadow-sm transition"
            >
              <HeartHandshake className="w-4 h-4 text-[#E3BE76]" />
              <span>{labels.btn_donate}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
