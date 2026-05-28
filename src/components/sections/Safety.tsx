"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Moon,
  Radar,
  Shield,
  ShieldCheck,
  Siren,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SAFETY_FEATURES } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { SOSMockup } from "@/components/safety/SOSMockup";
import { SafetyFeatureCard } from "@/components/safety/SafetyFeatureCard";

const iconMap: Record<string, LucideIcon> = {
  Siren,
  MapPin,
  ShieldCheck,
  Radar,
  Users,
  Moon,
};

const accentPattern: ("purple" | "red")[] = [
  "red",
  "purple",
  "purple",
  "purple",
  "purple",
  "red",
];

export function Safety() {
  return (
    <section
      id="safety"
      className="relative section-padding overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 bg-[#030014]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0014] via-[#030014] to-[#080012]" />

      <motion.div
        className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-purple/20 blur-[120px]"
        animate={{ opacity: [0.2, 0.35, 0.2], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-red-600/15 blur-[100px]"
        animate={{ opacity: [0.15, 0.3, 0.15], scale: [1.1, 1, 1.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 safety-section-gradient opacity-60 pointer-events-none" />

      <div className="relative section-container">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
          initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-sm font-medium text-red-400 mb-6 shadow-[0_0_20px_rgba(239,68,68,0.15)]">
            <Shield size={14} />
            Safety First
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Designed Around{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender via-purple to-red-400">
              Women&apos;s Safety
            </span>
          </h2>
          <p className="mt-4 text-lg text-white/55 leading-relaxed">
            Every feature at Zeppy is built to make women feel safer during
            daily travel.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid sm:grid-cols-2 gap-4 sm:gap-5 order-2 lg:order-1"
          >
            {SAFETY_FEATURES.map((feature, index) => {
              const Icon = iconMap[feature.icon];
              return Icon ? (
                <SafetyFeatureCard
                  key={feature.title}
                  icon={Icon}
                  title={feature.title}
                  description={feature.description}
                  accent={accentPattern[index]}
                />
              ) : null;
            })}
          </motion.div>

          <motion.div
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 40, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <SOSMockup />
          </motion.div>
        </div>

        <motion.div
          className="mt-16 sm:mt-20 flex flex-wrap justify-center gap-6 sm:gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { label: "SOS Response", value: "< 30 sec" },
            { label: "Safety Monitoring", value: "24/7" },
            { label: "Female Captains", value: "100%" },
          ].map((item) => (
            <motion.div
              key={item.label}
              variants={fadeInUp}
              className="text-center px-6 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <p className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-lavender">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-white/50">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
