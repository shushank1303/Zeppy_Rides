"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Download } from "lucide-react";
import { HeroBackground } from "@/components/hero/HeroBackground";
import { PhoneMockup } from "@/components/hero/PhoneMockup";
import { HeroStatCards } from "@/components/hero/HeroStatCards";
import { FloatingScooters } from "@/components/hero/FloatingScooters";
import { fadeInUp, slideInRight } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#030014] pt-24 pb-20 sm:pt-28 lg:pt-32">
      <HeroBackground />
      <FloatingScooters />

      <div className="relative section-container">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center min-h-[calc(100vh-7rem)]">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left z-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 rounded-full border border-purple/40 bg-purple/10 px-4 py-2 text-sm font-medium text-lavender backdrop-blur-sm mb-6 shadow-[0_0_24px_rgba(124,58,237,0.2)]"
            >
              <Sparkles size={14} className="text-purple" />
              Coming Soon
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-purple" />
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[3.25rem] font-bold leading-[1.08] tracking-tight text-white">
              Safe Rides For Women,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender via-purple to-violet-400">
                By Women.
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-white/60 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Zeppy Rides is building India&apos;s safest female-led bike taxi
              platform focused on security, trust, and empowerment.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="#early-access"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-purple px-8 py-4 text-base font-semibold text-white shadow-lg shadow-purple/40 hover:shadow-[0_0_40px_rgba(124,58,237,0.5)] hover:bg-purple-dark transition-all duration-300"
                >
                  Get Early Access
                  <ArrowRight size={20} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/coming-soon"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm hover:border-purple/50 hover:bg-purple/10 hover:shadow-[0_0_32px_rgba(124,58,237,0.25)] transition-all duration-300"
                >
                  <Download size={18} className="text-lavender group-hover:text-white transition-colors" />
                  Download App
                </Link>
              </motion.div>
            </div>

            <div className="mt-10 lg:max-w-md">
              <HeroStatCards />
            </div>
          </motion.div>

          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="relative flex flex-col items-center justify-center z-10"
          >
            <div className="relative w-full flex justify-center">
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="h-64 w-64 sm:h-80 sm:w-80 rounded-full border border-purple/20 bg-purple/5 blur-sm" />
              </motion.div>
              <PhoneMockup />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
        <motion.div
          className="h-8 w-5 rounded-full border border-white/20 flex justify-center pt-1.5"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="h-1.5 w-1 rounded-full bg-purple"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
