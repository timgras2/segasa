import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { site } from "@/content/site";
import { sharedOpenGraph } from "@/lib/metadata";
import "./globals.css";

const jakarta = localFont({
  src: "../fonts/PlusJakartaSans.ttf",
  display: "swap",
  variable: "--font-jakarta",
  weight: "200 800",
});

const origin = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(
    origin || `http://127.0.0.1:${process.env.PORT || "3196"}`,
  ),
  title: {
    default: site.title,
    template: "%s | Segasa",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    ...sharedOpenGraph,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  // A local prototype should not be indexed until a confirmed origin is supplied.
  robots: { index: Boolean(origin), follow: Boolean(origin) },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={site.locale} className={jakarta.variable}>
      <body id="top">
        <a href="#main-content" className="skip-link">
          {site.labels.skip}
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
