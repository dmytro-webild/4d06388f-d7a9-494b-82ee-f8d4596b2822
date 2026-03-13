"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import {
  Award,
  Zap,
  Users,
  TrendingUp,
} from "lucide-react";

export default function AboutPage() {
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

      <div id="about-mission" data-section="about-mission">
        <FeatureBorderGlow
          title="About PDFHub"
          description="We're revolutionizing digital product distribution in Bangladesh with premium PDFs, instant Telegram delivery, and secure payment solutions"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          features={[
            {
              icon: Award,
              title: "Premium Quality",
              description:
                "Curated collection of high-quality PDFs from verified authors and publishers, ensuring authentic and valuable content",
            },
            {
              icon: Zap,
              title: "Instant Delivery",
              description:
                "Receive your purchased PDFs instantly via Telegram bot after payment confirmation - no waiting, no manual processes",
            },
            {
              icon: Users,
              title: "Community Driven",
              description:
                "Thousands of satisfied customers across Bangladesh benefit from our platform daily for learning, career growth, and personal development",
            },
          ]}
        />
      </div>

      <div id="about-stats" data-section="about-stats">
        <MetricCardTwo
          title="PDFHub by Numbers"
          description="Our impact and growth in the digital marketplace"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          metrics={[
            {
              id: "stat1",
              value: "50,000+",
              description: "Active Users",
            },
            {
              id: "stat2",
              value: "5,000+",
              description: "Premium PDFs",
            },
            {
              id: "stat3",
              value: "100,000+",
              description: "Downloads",
            },
            {
              id: "stat4",
              value: "98%",
              description: "Satisfaction Rate",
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