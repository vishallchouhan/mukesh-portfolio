import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_CONFIG } from "@/lib/portfolio-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.shortName} — ${SITE_CONFIG.roleTitle}`,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Mukesh Chouhan",
    "Web Developer",
    "Freelance Web Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Frontend Developer",
  ],
  authors: [{ name: SITE_CONFIG.shortName }],
  creator: SITE_CONFIG.shortName,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${SITE_CONFIG.shortName} — ${SITE_CONFIG.roleTitle}`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.shortName,
  },
  twitter: {
    card: "summary",
    title: `${SITE_CONFIG.shortName} — ${SITE_CONFIG.roleTitle}`,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#07070b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#07070b] text-zinc-100">
        {children}
      </body>
    </html>
  );
}
