import type { Metadata, Viewport } from "next";
import { Mukta } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBar from "@/components/layout/MobileBar";
import MotionPrefs from "@/components/layout/MotionPrefs";
import Chatbot from "@/components/chat/Chatbot";
import "./globals.css";

// One family for English and Marathi, so both languages look the same and read
// easily at large sizes. Designed by Ek Type for Indian scripts.
const mukta = Mukta({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-mukta",
  display: "swap",
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live domain once the site is hosted.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Sahayog Co-operative Credit Society Ltd., Mumbai",
    template: "%s — Sahayog Co-operative Credit Society, Mumbai",
  },
  description:
    "Sahayog Co-operative Credit Society Ltd., Mumbai — serving 31,000+ members since 1985. Deposit rates up to 10.50% p.a., gold loans, home and business loans across six branches.",
  openGraph: {
    title: "Sahayog Co-operative Credit Society Ltd., Mumbai",
    description: "Built on trust. Grown together. Serving Mumbai since 1985.",
    images: ["/img/photos/hero-mumbai.webp"],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2e3192",
};

// Marathi pages live under /mr/. Set <html lang> before first paint so the
// Marathi typography rules apply immediately.
const LANG_SCRIPT = `document.documentElement.lang=/^\\/mr(\\/|$)/.test(location.pathname)?"mr":"en"`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      // Smooth scrolling is for in-page links only; Next.js jumps instantly between pages.
      data-scroll-behavior="smooth"
      className={mukta.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
      </head>
      <body>
        <MotionPrefs>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileBar />
          <Chatbot />
        </MotionPrefs>
      </body>
    </html>
  );
}
