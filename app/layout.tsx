import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ChatButton } from "@/components/layout/ChatButton";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/Providers";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/data/site";
import { buildMetadata, organizationJsonLd } from "@/lib/seo";
import "./globals.css";

const font = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...buildMetadata(),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "Maruti Technology",
    "mobile app company",
    "Android apps",
    "iOS apps",
    "product company Surat",
    "app development",
    "UI/UX design",
  ],
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1A73E8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <Providers>
          <ScrollProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ChatButton />
        </Providers>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
