import type { Metadata } from "next";
import { Hind_Siliguri, Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import TopUtilityBar from "@/components/TopUtilityBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Toast from "@/components/Toast";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "আল-ইহসান ফাউন্ডেশন | স্বচ্ছতা ও প্রকল্প ব্যবস্থাপনা পোর্টাল",
  description:
    "২০০৬ সাল থেকে পরিচালিত আল-ইহসান ফাউন্ডেশনের পরিচিতি, ২০ বছরের কাজের আর্কাইভ এবং প্রজেক্টভিত্তিক আয়-ব্যয়ের স্বচ্ছ হিসাব পোর্টাল।",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="bn"
      className={`${hindSiliguri.variable} ${inter.variable}`}
    >
      <body className="antialiased min-h-screen flex flex-col selection:bg-emeraldDeep selection:text-white">
        <AppProvider>
          <Toast />
          <TopUtilityBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
