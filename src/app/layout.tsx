import type { Metadata } from "next";

// ========================================
// WEBSITE FONTS — SELF-HOSTED
// ========================================

import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";

import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/cormorant-garamond/700-italic.css";

import "@fontsource-variable/manrope";

// ========================================
// GLOBAL COMPONENTS
// ========================================

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import "./globals.css";

// ========================================
// WEBSITE METADATA
// ========================================

export const metadata: Metadata = {
  title: {
    default:
      "Terra & Trails | Extraordinary Journeys",

    template:
      "%s | Terra & Trails",
  },

  description:
    "Discover extraordinary destinations, luxury stays and thoughtfully curated travel experiences.",
};

// ========================================
// ROOT LAYOUT
// ========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

      <body className="flex min-h-screen flex-col antialiased">

        {/* Global Navigation */}

        <Navbar />

        {/* Individual Page Content */}

        <div className="flex-1">

          {children}

        </div>

        {/* Global Footer */}

        <Footer />

      </body>

    </html>
  );
}