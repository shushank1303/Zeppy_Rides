"use client";

import { motion } from "framer-motion";
import {
  Crown,
  Heart,
  IndianRupee,
  Radar,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { WHY_ZEPPY } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { WhyBackground } from "@/components/why/WhyBackground";
import { BentoCard } from "@/components/why/BentoCard";

const iconMap: Record<string, LucideIcon> = {
  Crown,
  Heart,
  Radar,
  ShieldCheck,
  IndianRupee,
  Users,
};

export function WhyZeppy() {
  return (
    <section
      id="why-zeppy"
      className="relative section-padding overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 bg-[#040018]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#030014] via-[#05001a] to-[#030014]" />
      <WhyBackground />

      <div className="relative section-container">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-16"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-purple/30 bg-purple/10 px-4 py-1.5 text-sm font-medium text-lavender mb-6">
            <Sparkles size={14} />
            Why Zeppy Rides?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Built for trust.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender to-purple">
              Ready for launch.
            </span>
          </h2>
          <p className="mt-4 text-lg text-white/50 leading-relaxed">
            We&apos;re reimagining urban mobility for women — with safety,
            community, and affordability at the core of every ride.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3 gap-4 sm:gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {WHY_ZEPPY.map((item) => {
            const Icon = iconMap[item.icon];
            if (!Icon) return null;
            return (
              <BentoCard
                key={item.title}
                icon={Icon}
                title={item.title}
                description={item.description}
                size={item.size}
              />
            );
          })}
        </motion.div>

        <motion.p
          className="mt-12 text-center text-sm text-white/40"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Join thousands of women on the waitlist before we go live.
        </motion.p>
      </div>
    </section>
  );
}
