import type { Metadata } from "next";
import { Fraunces, Nunito } from "next/font/google";
import localFont from "next/font/local";
import { WEB_ASSETS } from "@/lib/assets";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { cn } from "@/lib/utils";
import "./globals.css";

const bodyFont = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-farm-body",
  display: "swap",
});

const displayFont = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-farm-display",
  display: "swap",
});

const handFont = localFont({
  src: [
    { path: "../public/design-assets/background-textures/Caveat-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/design-assets/background-textures/Caveat-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-farm-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Old MacDonald Had a School | Song-First Classroom Resources",
  description:
    "Calm, song-first early-years classroom lessons and circle routines built around the recordings of Kathy Reid-Naiman (Merriweather Records), with handcrafted visual worlds by Jesse Naiman.",
  icons: {
    icon: [
      { url: WEB_ASSETS["brand-emblem-favicon-32"].publicPath, sizes: "32x32", type: "image/png" },
      { url: WEB_ASSETS["brand-emblem-nav-44"].publicPath, sizes: "44x44", type: "image/png" },
    ],
    shortcut: WEB_ASSETS["brand-emblem-favicon-32"].publicPath,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(bodyFont.variable, displayFont.variable, handFont.variable)}
      data-brand="omhas"
      data-scroll-behavior="smooth"
    >
      <body>
        <div className="flex min-h-screen flex-col">
          <a
            href="#main-content"
            className="sr-only fixed left-4 top-4 z-50 rounded-md bg-denim-indigo-deep px-4 py-3 font-bold text-ink-on-dark shadow-lg focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-paper-note"
          >
            Skip to classroom content
          </a>
          <SiteHeader />
          <main id="main-content" className="flex min-h-0 min-w-0 flex-1 flex-col">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
