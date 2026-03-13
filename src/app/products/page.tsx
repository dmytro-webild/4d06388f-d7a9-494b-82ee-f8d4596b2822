"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Code, Shield, BookOpen, BookMarked, Sparkles, Award } from "lucide-react";

export default function ProductsPage() {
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
          button={{ text: "Dashboard", href: "/dashboard" }}
        />
      </div>

      <div id="all-products" data-section="all-products">
        <ProductCardTwo
          title="Complete PDF Collection"
          description="Browse our complete catalog of premium digital products across all categories"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            {
              id: "prog-advanced",
              brand: "Programming",
              name: "Advanced Python Programming Guide",
              price: "৳499",
              rating: 4.8,
              reviewCount: "1,240",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=nsv5rl&_wi=2",
              imageAlt: "programming book cover design",
            },
            {
              id: "cyber-intro",
              brand: "Cybersecurity",
              name: "Cybersecurity Fundamentals",
              price: "৳599",
              rating: 4.9,
              reviewCount: "892",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=6l8cwe&_wi=2",
              imageAlt: "cybersecurity guide book cover",
            },
            {
              id: "study-complete",
              brand: "Study Notes",
              name: "Complete Study Notes Bundle",
              price: "৳799",
              rating: 4.7,
              reviewCount: "654",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=994dos&_wi=2",
              imageAlt: "study notes organized design",
            },
            {
              id: "islamic-guides",
              brand: "Islamic Books",
              name: "Islamic Knowledge Collection",
              price: "৳449",
              rating: 5,
              reviewCount: "1,567",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=umtrz5&_wi=2",
              imageAlt: "Islamic book gold design elegant",
            },
            {
              id: "self-dev-master",
              brand: "Self Development",
              name: "Personal Growth Mastery",
              price: "৳699",
              rating: 4.6,
              reviewCount: "2,103",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=2z7jmd&_wi=2",
              imageAlt: "self development personal growth book",
            },
            {
              id: "web-dev-full",
              brand: "Programming",
              name: "Full Stack Web Development",
              price: "৳899",
              rating: 4.8,
              reviewCount: "1,456",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=47g1c2&_wi=2",
              imageAlt: "advanced Python programming guide",
            },
            {
              id: "cyber-advanced",
              brand: "Cybersecurity",
              name: "Ethical Hacking Complete Guide",
              price: "৳749",
              rating: 4.9,
              reviewCount: "1,123",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=qlf084",
              imageAlt: "ethical hacking beginners guide",
            },
            {
              id: "study-masters",
              brand: "Study Notes",
              name: "Masters Exam Preparation Kit",
              price: "৳899",
              rating: 4.8,
              reviewCount: "987",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=994dos&_wi=3",
              imageAlt: "study notes organized design",
            },
            {
              id: "self-leadership",
              brand: "Self Development",
              name: "Leadership Excellence Program",
              price: "৳649",
              rating: 4.7,
              reviewCount: "1,834",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=2z7jmd&_wi=3",
              imageAlt: "self development personal growth book",
            },
          ]}
        />
      </div>

      <div id="categories-filter" data-section="categories-filter">
        <FeatureBorderGlow
          title="Filter by Category"
          description="Select a category to explore specific types of PDFs"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          features={[
            {
              icon: Code,
              title: "Programming",
              description: "Master Python, JavaScript, Web Dev, System Design, and more advanced coding concepts",
            },
            {
              icon: Shield,
              title: "Cyber Security",
              description: "Learn ethical hacking, penetration testing, security audits, and vulnerability assessments",
            },
            {
              icon: BookOpen,
              title: "Study Notes",
              description: "Comprehensive notes for all major subjects, exams, and academic courses",
            },
            {
              icon: BookMarked,
              title: "Islamic Books",
              description: "Religious knowledge, Islamic teachings, Quran studies, and spiritual guidance",
            },
            {
              icon: Sparkles,
              title: "Self Development",
              description: "Personal growth, productivity, habit building, success mindset, and life coaching",
            },
            {
              icon: Award,
              title: "Bestsellers",
              description: "Top-rated PDFs with thousands of positive reviews and downloads",
            },
          ]}
        />
      </div>

      <div id="products-cta" data-section="products-cta">
        <ContactText
          text="Find the perfect PDF for your needs. Secure payment, instant Telegram delivery, and lifetime access to all your purchases."
          background={{ variant: "animated-grid" }}
          useInvertedBackground={false}
          buttons={[
            { text: "Start Shopping", href: "/products" },
            { text: "Back to Home", href: "/" },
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