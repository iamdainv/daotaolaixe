import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/constants";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/ui/FloatingActions";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a56db",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | Đào Tạo Lái Xe Uy Tín TP.HCM`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "đào tạo lái xe",
    "học lái xe TP.HCM",
    "bằng lái xe B1 B2",
    "trung tâm lái xe Đức Thịnh",
    "học lái xe ô tô",
    "sát hạch lái xe",
    "bằng lái xe hạng C",
    "học lái xe Quận 7",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Đào Tạo Lái Xe Uy Tín TP.HCM`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Đào Tạo Lái Xe Uy Tín`,
    description: SITE_CONFIG.description,
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: SITE_CONFIG.url,
    languages: {
      "vi-VN": SITE_CONFIG.url,
    },
  },
  verification: {
    // Lấy mã này tại: https://search.google.com/search-console
    // google: "abc123xyz...",
  },
  category: "education",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "DrivingSchool",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/logo.png`,
  description: SITE_CONFIG.description,
  telephone: SITE_CONFIG.phone,
  email: SITE_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.address,
    addressLocality: "TP. Hồ Chí Minh",
    addressCountry: "VN",
  },
  openingHours: "Mo-Su 07:00-18:00",
  foundingDate: SITE_CONFIG.established,
  sameAs: [SITE_CONFIG.fanpage, SITE_CONFIG.youtube],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Các khóa học lái xe",
    itemListElement: [
      { "@type": "Course", name: "Bằng lái xe hạng B1" },
      { "@type": "Course", name: "Bằng lái xe hạng B2" },
      { "@type": "Course", name: "Bằng lái xe hạng C" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body className={`${inter.className} bg-white`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
