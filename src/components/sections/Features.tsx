"use client";

import { motion } from "framer-motion";
import {
  Clock,
  Heart,
  IndianRupee,
  MapPin,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FEATURES } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  IndianRupee,
  Clock,
  MapPin,
  Heart,
  Sparkles,
};

export function Features() {
  return (
    <section id="features" className="section-dark-alt section-padding scroll-mt-24">
      <div className="section-container">
        <SectionHeading
          badge="Features"
          title="Everything you need for a worry-free commute"
          subtitle="Designed around safety, affordability, and reliability — because your daily ride deserves better."
        />

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {FEATURES.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.article
                key={feature.title}
                variants={fadeInUp}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                className="group glass-panel rounded-3xl p-7 sm:p-8 transition-all duration-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple/20 bg-purple/10 text-lavender transition-all duration-300 group-hover:border-purple/40 group-hover:shadow-[0_0_24px_rgba(124,58,237,0.25)]">
                  {Icon && <Icon size={24} strokeWidth={1.5} />}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-white/50 leading-relaxed">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
