import type { Metadata } from "next";

import {
  Cormorant_Garamond,
  Manrope,
} from "next/font/google";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import "./globals.css";

// ========================================
// WEBSITE FONTS
// ========================================

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],

  weight: [
    "400",
    "500",
    "600",
    "700",
  ],

  style: [
    "normal",
    "italic",
  ],

  variable: "--font-cormorant",

  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],

  variable: "--font-manrope",

  display: "swap",
});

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

      <body
        className={`${cormorant.variable} ${manrope.variable} flex min-h-screen flex-col antialiased`}
      >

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