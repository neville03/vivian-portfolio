import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "./content";
import "./globals.css";

const display = localFont({ src: "./fonts/bebas-neue.woff2", variable: "--f-display" });
const serif = localFont({ src: "./fonts/instrument-serif.woff2", variable: "--f-serif" });
const amp = localFont({ src: "./fonts/instrument-serif-italic.woff2", variable: "--f-amp", preload: false });
const sans = localFont({ src: "./fonts/instrument-sans.woff2", weight: "400 700", variable: "--f-sans" });
const mono = localFont({ src: "./fonts/plex-mono.woff2", variable: "--f-mono", preload: false });

const title = `${site.name} | Product & Brand Builder`;

export const metadata: Metadata = {
  title,
  description: site.description,
  openGraph: { title, description: site.description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#e8e8e4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [display, serif, amp, sans, mono].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <body>{children}</body>
    </html>
  );
}
