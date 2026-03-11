/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Facebook, Instagram, ChevronDown } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Story } from "./components/Story";
import { Features } from "./components/Features";
import { Promo } from "./components/Promo";
import { Menu } from "./components/Menu";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <main className="min-h-screen bg-stone-50 relative overflow-clip selection:bg-amber-100 selection:text-amber-900">
      <Navbar />
      <Hero />

      {/* Background Text Overlay */}
      <div className="absolute -bottom-20 -left-20 text-[20vw] font-black text-stone-100 select-none pointer-events-none z-0 uppercase leading-none">
        Coffee
      </div>

      {/* Story & Features Sections */}
      <section className="max-w-7xl mx-auto px-8 py-24 space-y-24 relative z-10">
        <Story />
        <Features />
        <Menu />
        <Testimonials />
        <Promo />
      </section>

      <Footer />
    </main>
  );
}



