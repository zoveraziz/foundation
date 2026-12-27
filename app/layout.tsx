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
  metadataBase: new URL("https://foundation-lemon-tau.vercel.app"),
  title: "আল-ইহসান ফাউন্ডেশন | স্বচ্ছতা ও প্রকল্প ব্যবস্থাপনা পোর্টাল",
  description:
    "২০০৬ সাল থেকে শিক্ষা, বিশুদ্ধ পানি ও জরুরি মানবিক সহায়তায় কাজ করছে আল-ইহসান ফাউন্ডেশন। প্রতিটি প্রকল্পের আয়-ব্যয়, দাতার তালিকা ও ডিজিটাল রশিদ সবার জন্য উন্মুক্ত।",
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: "https://foundation-lemon-tau.vercel.app",
    siteName: "আল-ইহসান ফাউন্ডেশন",
    title: "আল-ইহসান ফাউন্ডেশন | স্বচ্ছতা ও প্রকল্প ব্যবস্থাপনা পোর্টাল",
    description:
      "বিশ্বাসের সাথে মানবতা। প্রতিটি টাকার স্বচ্ছ হিসাব। ৯৪.২% সরাসরি প্রকল্পে ব্যয়, ২০ বছরের কাজের আর্কাইভ এবং প্রজেক্টভিত্তিক উন্মুক্ত হিসাব পোর্টাল।",
    images: [
      {
        url: "/og-foundation.png",
        width: 1200,
        height: 630,
        alt: "আল-ইহসান ফাউন্ডেশন — বিশ্বাসের সাথে মানবতা, প্রতিটি টাকার স্বচ্ছ হিসাব",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "আল-ইহসান ফাউন্ডেশন | স্বচ্ছতা ও প্রকল্প ব্যবস্থাপনা পোর্টাল",
    description:
      "বিশ্বাসের সাথে মানবতা। প্রতিটি টাকার স্বচ্ছ হিসাব। ৯৪.২% সরাসরি প্রকল্পে ব্যয় ও প্রজেক্টভিত্তিক উন্মুক্ত হিসাব পোর্টাল।",
    images: ["/og-foundation.png"],
  },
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
