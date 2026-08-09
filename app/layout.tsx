import type { Metadata, Viewport } from "next";
import { Mulish, Noto_Sans_Tamil } from "next/font/google";
import { siteConfig } from "@/config/site";
import { MetaPixel } from "@/components/MetaPixel";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

// Mulish is the typeface used on maawellness.in.
const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Tamil script coverage — the page copy is Tanglish, so this carries most of it.
const notoTamil = Noto_Sans_Tamil({
  variable: "--font-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const title = "Mr. Perfect Men Wellness | 25+ Ayurvedic Herbs — Maa Wellness";
const description =
  "Mr. Perfect Men Wellness — 25+ Ayurvedic herbs-ஓட உருவாக்கப்பட்ட natural men's wellness formula. Energy, vitality, stamina & intimate wellness-க்கு natural support.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title,
  description,
  applicationName: siteConfig.brand,
  icons: {
    icon: [
      { url: "/brand/icon-red-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/icon-red-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/brand/apple-icon.png",
  },
  openGraph: {
    title,
    description,
    siteName: siteConfig.brand,
    type: "website",
    locale: "ta_IN",
    images: [{ url: "/brand/icon-red-192.png", width: 192, height: 192 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/brand/icon-red-192.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ff1616",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ta"
      className={`${mulish.variable} ${notoTamil.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MetaPixel />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
