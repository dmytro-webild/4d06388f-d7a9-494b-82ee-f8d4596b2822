import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "PDFHub - Premium PDFs with Instant Telegram Delivery",
  description: "Buy high-quality PDFs instantly with secure bKash/Nagad payment. Programming, Security, Study Notes, Islamic Books, Self Development. Delivered via Telegram bot.",
  keywords: "PDF books, digital products, programming guides, cybersecurity, study notes, Islamic books, self development, instant download, Telegram bot",
  metadataBase: new URL("https://pdfhub.example.com"),
  alternates: {
    canonical: "https://pdfhub.example.com",
  },
  openGraph: {
    title: "PDFHub - Buy Premium PDFs Instantly",
    description: "Discover thousands of high-quality PDFs. Instant Telegram delivery, secure payment, lifetime access.",
    url: "https://pdfhub.example.com",
    siteName: "PDFHub",
    type: "website",
    images: [
      {
        url: "https://pdfhub.example.com/og-image.jpg",
        alt: "PDFHub Premium PDF Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PDFHub - Buy Premium PDFs",
    description: "Instant Telegram delivery with secure payment",
    images: ["https://pdfhub.example.com/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${halant.variable} ${inter.variable} ${interTight.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
          }}
        />
        </body>
      </ServiceWrapper>
    </html>
  );
}