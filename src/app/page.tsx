"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroLogoBillboard from "@/components/sections/hero/HeroLogoBillboard";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import TestimonialCardTen from "@/components/sections/testimonial/TestimonialCardTen";
import FaqSplitMedia from "@/components/sections/faq/FaqSplitMedia";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import {
  Code,
  Shield,
  BookOpen,
  BookMarked,
  Sparkles,
  Award,
} from "lucide-react";

export default function HomePage() {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "Products", id: "products" },
    { name: "Categories", id: "categories" },
    { name: "About", id: "about" },
  ];

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Categories", href: "/categories" },
    { name: "About", href: "/about" },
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

  const productNavItems = navItems.map((item) => ({
    ...item,
    href:
      item.id === "home"
        ? "/"
        : item.id === "products"
          ? "/products"
          : item.id === "categories"
            ? "/categories"
            : item.id === "about"
              ? "/about"
              : "/",
  }));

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

      <div id="hero" data-section="hero">
        <HeroLogoBillboard
          logoText="Buy Premium PDFs Instantly"
          description="Discover thousands of high-quality PDFs across Programming, Cyber Security, Study Notes, Islamic Books, and Self Development. Instant Telegram bot delivery, secure payment, and lifetime access."
          buttons={[
            {
              text: "Browse PDFs",
              href: "/products",
            },
            {
              text: "Learn More",
              href: "#features",
            },
          ]}
          background={{
            variant: "gradient-bars",
          }}
          buttonAnimation="slide-up"
          mediaAnimation="opacity"
        />
      </div>

      <div id="featured-products" data-section="featured-products">
        <ProductCardTwo
          title="Featured PDFs"
          description="Handpicked premium digital products curated for maximum value"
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
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=nsv5rl&_wi=1",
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
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=6l8cwe&_wi=1",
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
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=994dos&_wi=1",
              imageAlt: "Study Notes Bundle",
            },
            {
              id: "islamic-guides",
              brand: "Islamic Books",
              name: "Islamic Knowledge Collection",
              price: "৳449",
              rating: 5,
              reviewCount: "1,567",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=umtrz5&_wi=1",
              imageAlt: "Islamic Knowledge Collection",
            },
            {
              id: "self-dev-master",
              brand: "Self Development",
              name: "Personal Growth Mastery",
              price: "৳699",
              rating: 4.6,
              reviewCount: "2,103",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=2z7jmd&_wi=1",
              imageAlt: "Personal Growth Mastery",
            },
            {
              id: "web-dev-full",
              brand: "Programming",
              name: "Full Stack Web Development",
              price: "৳899",
              rating: 4.8,
              reviewCount: "1,456",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=47g1c2&_wi=1",
              imageAlt: "Full Stack Web Development",
            },
          ]}
        />
      </div>

      <div id="categories" data-section="categories">
        <FeatureBorderGlow
          title="Browse by Category"
          description="Find exactly what you're looking for in our curated collections"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          features={[
            {
              icon: Code,
              title: "Programming",
              description:
                "Master Python, JavaScript, Web Dev, System Design, and more advanced coding concepts",
            },
            {
              icon: Shield,
              title: "Cyber Security",
              description:
                "Learn ethical hacking, penetration testing, security audits, and vulnerability assessments",
            },
            {
              icon: BookOpen,
              title: "Study Notes",
              description:
                "Comprehensive notes for all major subjects, exams, and academic courses",
            },
            {
              icon: BookMarked,
              title: "Islamic Books",
              description:
                "Religious knowledge, Islamic teachings, Quran studies, and spiritual guidance",
            },
            {
              icon: Sparkles,
              title: "Self Development",
              description:
                "Personal growth, productivity, habit building, success mindset, and life coaching",
            },
            {
              icon: Award,
              title: "Bestsellers",
              description:
                "Top-rated PDFs with thousands of positive reviews and downloads",
            },
          ]}
        />
      </div>

      <div id="bestsellers" data-section="bestsellers">
        <MetricCardTwo
          title="Best Selling PDFs This Month"
          description="Top-performing products based on downloads and customer ratings"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          metrics={[
            {
              id: "bestseller1",
              value: "Advanced Python",
              description: "1,240+ downloads",
            },
            {
              id: "bestseller2",
              value: "Cybersecurity 101",
              description: "892+ downloads",
            },
            {
              id: "bestseller3",
              value: "Study Master",
              description: "654+ downloads",
            },
            {
              id: "bestseller4",
              value: "Islamic Guides",
              description: "1,567+ downloads",
            },
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Customer Reviews"
          description="What our customers say about their PDFHub experience"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "testimonial1",
              title: "Game Changer for My Career",
              quote:
                "The Python programming guide completely transformed my coding skills. Instant delivery via Telegram bot was incredibly convenient!",
              name: "Ahmed Khan",
              role: "Software Developer",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ivv67j",
              imageAlt: "professional headshot portrait",
            },
            {
              id: "testimonial2",
              title: "Best Security Learning Resource",
              quote:
                "Comprehensive cybersecurity guide with real-world examples. Worth every taka. The Telegram integration makes everything seamless.",
              name: "Fatima Hasan",
              role: "Security Analyst",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=6jnyhu",
              imageAlt: "professional woman headshot",
            },
            {
              id: "testimonial3",
              title: "Exceeded My Expectations",
              quote:
                "Study notes were well-organized and helped me ace my exams. The instant download was amazing!",
              name: "Rashid Ahmed",
              role: "University Student",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=hja1j3",
              imageAlt: "young professional headshot",
            },
            {
              id: "testimonial4",
              title: "Authentic Islamic Knowledge",
              quote:
                "The Islamic book collection is authentic and well-curated. Perfect for spiritual growth. Highly recommend!",
              name: "Aisha Begum",
              role: "Islamic Scholar",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=c5nmgm",
              imageAlt: "diverse professional portrait",
            },
            {
              id: "testimonial5",
              title: "Life-Changing Personal Development",
              quote:
                "Self-development PDFs helped me build better habits and improve my productivity. Best investment ever!",
              name: "Karim Hassan",
              role: "Entrepreneur",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=w5txe9",
              imageAlt: "professional developer photo",
            },
            {
              id: "testimonial6",
              title: "Professional & Reliable Service",
              quote:
                "PDFHub offers premium quality PDFs with secure payment and instant delivery. Exactly what I needed!",
              name: "Nadia Khan",
              role: "Corporate Manager",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=yf7cmu",
              imageAlt: "successful entrepreneur portrait",
            },
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Everything you need to know about PDFHub services"
          textboxLayout="default"
          useInvertedBackground={false}
          mediaAnimation="opacity"
          faqsAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=swd5ay"
          imageAlt="FAQ frequently asked questions design"
          mediaPosition="right"
          faqs={[
            {
              id: "faq1",
              title: "How do I purchase a PDF?",
              content:
                "Simply browse our collection, select your desired PDF, click 'Buy Now', complete payment via bKash or Nagad, and you'll receive the download link instantly through Telegram bot. No manual intervention needed.",
            },
            {
              id: "faq2",
              title: "What payment methods do you accept?",
              content:
                "We currently accept bKash and Nagad - the two most popular payment gateways in Bangladesh. Both are secure, instant, and widely used.",
            },
            {
              id: "faq3",
              title: "When will I receive my PDF?",
              content:
                "After successful payment verification, your PDF download link is sent instantly through your Telegram bot. Usually within seconds!",
            },
            {
              id: "faq4",
              title: "Can I download the PDF multiple times?",
              content:
                "Yes! You have unlimited downloads of your purchased PDF. Your download link has expiration and anti-sharing protection for security.",
            },
            {
              id: "faq5",
              title: "Is my purchase history tracked?",
              content:
                "Yes, your entire purchase history is accessible in your Telegram bot. You can view all your purchases, re-download anytime, and apply referral codes.",
            },
            {
              id: "faq6",
              title: "How does the referral system work?",
              content:
                "Refer friends to PDFHub and earn commissions. Share your unique referral code, and you get rewards when your friends make purchases!",
            },
          ]}
        />
      </div>

      <div id="cta" data-section="cta">
        <ContactText
          text="Ready to start your learning journey? Join thousands of customers enjoying premium PDFs with instant Telegram delivery."
          background={{
            variant: "radial-gradient",
          }}
          useInvertedBackground={false}
          buttons={[
            {
              text: "Get Started Now",
              href: "/products",
            },
            {
              text: "Connect Telegram Bot",
              href: "#telegram-setup",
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