import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Instrument_Serif, Manrope, Tiro_Devanagari_Marathi } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Chatbot from "@/components/chat/Chatbot";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

// Devanagari faces for Marathi. They sit after the Latin fonts in the font
// stack, so the browser uses them only for Marathi characters.
const anek = Anek_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-anek",
  display: "swap",
});

const tiro = Tiro_Devanagari_Marathi({
  subsets: ["devanagari"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-tiro",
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
  themeColor: "#10133a",
};

// Marathi pages live under /mr/. Set <html lang> before first paint so the
// Marathi typography rules apply immediately.
const LANG_SCRIPT = `document.documentElement.lang=/^\\/mr(\\/|$)/.test(location.pathname)?"mr":"en"`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${instrument.variable} ${anek.variable} ${tiro.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
      </head>
      <body>
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Chatbot />
        </SmoothScroll>
      </body>
    </html>
  );
}
