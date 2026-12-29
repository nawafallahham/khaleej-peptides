import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Archivo } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import AnnouncementBar from "@/components/AnnouncementBar";
import AddedToast from "@/components/AddedToast";
import { SITE_URL } from "@/lib/constants";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AgeGate from "@/components/AgeGate";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppFAB from "@/components/WhatsAppFAB";

// One variable family: normal width for reading, wide and heavy for headlines and prices.
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"], display: "swap" });

export const viewport: Viewport = { themeColor: "#0b1730" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Khaleej Peptides | Research Peptides in the UAE",
  description:
    "Premium research-grade peptides, third-party tested to a minimum 99% purity. Pens & vials with fast delivery across the UAE.",
  openGraph: {
    title: "Khaleej Peptides | Research Peptides in the UAE",
    description:
      "Premium research-grade peptides, third-party tested to a minimum 99% purity.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${archivo.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        {/* Google tag (gtag.js) — Google Ads + GA4 (site-wide, once per page) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18299175469"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18299175469');
            ${process.env.NEXT_PUBLIC_GA4_ID ? `gtag('config', '${process.env.NEXT_PUBLIC_GA4_ID}');` : ""}
          `}
        </Script>
        <StoreProvider>
          <AgeGate />
          <AnnouncementBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <AddedToast />
          <WhatsAppFAB />
        </StoreProvider>
      </body>
    </html>
  );
}
