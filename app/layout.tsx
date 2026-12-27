import type { Metadata } from "next";
import { Noto_Sans_Bengali, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Toast from "@/components/Toast";

const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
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
    <html lang="bn" className={`${notoBengali.variable} ${plusJakarta.variable}`}>
      <body className="antialiased min-h-screen flex flex-col selection:bg-navy selection:text-white">
        <AppProvider>
          <Toast />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
