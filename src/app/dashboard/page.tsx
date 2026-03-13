"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";

export default function DashboardPage() {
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
      <div id="nav" data-section="nav" className="w-full">
        {/* Navbar placeholder - for dashboard, simple header */}
        <nav className="w-full border-b border-black/10 bg-white/80 backdrop-blur">
          <div className="mx-auto px-4 md:px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="text-xl font-semibold">PDFHub</div>
              <div className="flex items-center gap-4">
                <Link href="/" className="text-sm hover:text-black/60">
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </nav>
      </div>

      <main className="min-h-screen bg-gradient-to-b from-[#efebe5] to-[#f7f2ea] pt-20">
        <div className="mx-auto px-4 md:px-6 py-12 max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-light mb-4">
              Admin Dashboard
            </h1>
            <p className="text-lg text-black/60">
              Manage your PDFHub vendors, products, and payments
            </p>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Vendors Card */}
            <div className="bg-[#f7f2ea] border border-black/10 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">👥</div>
              <h3 className="text-xl font-light mb-2">Vendor Management</h3>
              <p className="text-black/60 mb-6 text-sm">
                Manage vendor accounts, approvals, and performance metrics
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-black font-medium hover:gap-3 transition-all"
              >
                View Vendors →
              </Link>
            </div>

            {/* Products Card */}
            <div className="bg-[#f7f2ea] border border-black/10 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">📚</div>
              <h3 className="text-xl font-light mb-2">Products</h3>
              <p className="text-black/60 mb-6 text-sm">
                Review, approve, and manage PDF listings and inventory
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-black font-medium hover:gap-3 transition-all"
              >
                Manage Products →
              </Link>
            </div>

            {/* Payments Card */}
            <div className="bg-[#f7f2ea] border border-black/10 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">💳</div>
              <h3 className="text-xl font-light mb-2">Payments</h3>
              <p className="text-black/60 mb-6 text-sm">
                Track transactions, settlements, and payment disputes
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-black font-medium hover:gap-3 transition-all"
              >
                View Payments →
              </Link>
            </div>

            {/* Analytics Card */}
            <div className="bg-[#f7f2ea] border border-black/10 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">📊</div>
              <h3 className="text-xl font-light mb-2">Analytics</h3>
              <p className="text-black/60 mb-6 text-sm">
                View sales trends, customer metrics, and performance reports
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-black font-medium hover:gap-3 transition-all"
              >
                View Analytics →
              </Link>
            </div>

            {/* Categories Card */}
            <div className="bg-[#f7f2ea] border border-black/10 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">🏷️</div>
              <h3 className="text-xl font-light mb-2">Categories</h3>
              <p className="text-black/60 mb-6 text-sm">
                Create and manage PDF categories and subcategories
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-black font-medium hover:gap-3 transition-all"
              >
                Manage Categories →
              </Link>
            </div>

            {/* Settings Card */}
            <div className="bg-[#f7f2ea] border border-black/10 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">⚙️</div>
              <h3 className="text-xl font-light mb-2">Settings</h3>
              <p className="text-black/60 mb-6 text-sm">
                Configure platform settings, commissions, and policies
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-black font-medium hover:gap-3 transition-all"
              >
                Go to Settings →
              </Link>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-[#f7f2ea] border border-black/10 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-light mb-8">Quick Stats</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-light mb-2 text-[#e1b875]">1,240</div>
                <p className="text-sm text-black/60">Total PDFs</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-light mb-2 text-[#e1b875]">245</div>
                <p className="text-sm text-black/60">Active Vendors</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-light mb-2 text-[#e1b875]">8,934</div>
                <p className="text-sm text-black/60">Total Downloads</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-light mb-2 text-[#e1b875]">৳5.2M</div>
                <p className="text-sm text-black/60">Platform Revenue</p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-[#f7f2ea] border border-black/10 rounded-2xl p-8">
            <h2 className="text-2xl font-light mb-6">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-4 border-b border-black/5">
                <div>
                  <p className="font-medium">New vendor registration: TechBooks Co.</p>
                  <p className="text-sm text-black/60">2 hours ago</p>
                </div>
                <span className="px-3 py-1 bg-[#e1b875]/20 text-black text-xs rounded-full">
                  Pending
                </span>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-black/5">
                <div>
                  <p className="font-medium">Payment settled: Vendor #1245</p>
                  <p className="text-sm text-black/60">5 hours ago</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                  Completed
                </span>
              </div>
              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium">New PDF submitted: Advanced Python Guide</p>
                  <p className="text-sm text-black/60">1 day ago</p>
                </div>
                <span className="px-3 py-1 bg-[#e1b875]/20 text-black text-xs rounded-full">
                  Pending
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </ThemeProvider>
  );
}