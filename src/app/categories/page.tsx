"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import {
  Code,
  Shield,
  BookOpen,
  BookMarked,
  Sparkles,
  Award,
} from "lucide-react";

export default function CategoriesPage() {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "Products", id: "products" },
    { name: "Categories", id: "categories" },
    { name: "About", id: "about" },
  ];

  const footerColumns = [
    {
      items: [
        { label: "Home", href: "/" },
        { label: "Products", href: "/products" },
        { label: "Categories", href: "/categories" },
        { label: "About", href: "/about" },
      ],
    },
    {
      items: [
        { label: "Telegram Bot", href: "#telegram" },
        { label: "Dashboard", href: "/dashboard" },
        { label: "Admin Panel", href: "/admin" },
        { label: "API Docs", href: "/docs" },
      ],
    },
    {
      items: [
        { label: "Payment Methods", href: "#payment" },
        { label: "Security", href: "#security" },
        { label: "Refund Policy", href: "/refund" },
        { label: "Terms & Conditions", href: "/terms" },
      ],
    },
    {
      items: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Contact Support", href: "/support" },
        { label: "FAQ", href: "#faq" },
        { label: "Become a Vendor", href: "/vendor" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="compact"
      sizing="largeSmallSizeMediumTitles"
      background="grid"
      cardStyle="glass-elevated"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="PDFHub"
          navItems={navItems}
          button={{
            text: "Dashboard",
            href: "/dashboard",
          }}
        />
      </div>

      <div id="categories-main" data-section="categories-main">
        <FeatureBorderGlow
          title="PDF Categories"
          description="Explore our comprehensive collection organized by subject matter and expertise level"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          features={[
            {
              icon: Code,
              title: "Programming",
              description:
                "Master Python, JavaScript, Web Dev, System Design, Data Structures, Algorithms, and more advanced coding concepts for developers of all levels",
            },
            {
              icon: Shield,
              title: "Cyber Security",
              description:
                "Learn ethical hacking, penetration testing, security audits, vulnerability assessments, network security, and incident response",
            },
            {
              icon: BookOpen,
              title: "Study Notes",
              description:
                "Comprehensive notes for all major subjects, competitive exams, academic courses, and professional certifications",
            },
            {
              icon: BookMarked,
              title: "Islamic Books",
              description:
                "Religious knowledge, Islamic teachings, Quran studies, Hadith collections, Islamic history, and spiritual guidance resources",
            },
            {
              icon: Sparkles,
              title: "Self Development",
              description:
                "Personal growth, productivity improvement, habit building, success mindset, leadership training, and life coaching materials",
            },
            {
              icon: Award,
              title: "Bestsellers",
              description:
                "Top-rated PDFs with thousands of positive reviews, highest downloads, and proven customer satisfaction",
            },
          ]}
        />
      </div>

      <div id="categories-featured" data-section="categories-featured">
        <ProductCardTwo
          title="Featured by Category"
          description="Browse top products from each category to find what suits your interests"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="bento-grid"
          animationType="slide-up"
          products={[
            {
              id: "prog-advanced",
              brand: "Programming",
              name: "Advanced Python Programming Guide",
              price: "৳499",
              rating: 4.8,
              reviewCount: "1,240",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=nsv5rl&_wi=3",
              imageAlt: "Advanced Python Guide Cover",
            },
            {
              id: "cyber-intro",
              brand: "Cybersecurity",
              name: "Cybersecurity Fundamentals",
              price: "৳599",
              rating: 4.9,
              reviewCount: "892",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=6l8cwe&_wi=3",
              imageAlt: "Cybersecurity Fundamentals Cover",
            },
            {
              id: "study-complete",
              brand: "Study Notes",
              name: "Complete Study Notes Bundle",
              price: "৳799",
              rating: 4.7,
              reviewCount: "654",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=994dos&_wi=4",
              imageAlt: "Study Notes Bundle",
            },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="PDFHub"
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}