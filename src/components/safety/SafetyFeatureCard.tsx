"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { fadeInUp } from "@/lib/animations";

interface SafetyFeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  accent?: "purple" | "red";
}

export function SafetyFeatureCard({
  icon: Icon,
  title,
  description,
  accent = "purple",
}: SafetyFeatureCardProps) {
  const glowClass =
    accent === "red"
      ? "hover:shadow-[0_0_40px_rgba(239,68,68,0.2)] hover:border-red-500/50"
      : "hover:shadow-[0_0_40px_rgba(124,58,237,0.25)] hover:border-purple/50";

  const iconBg =
    accent === "red"
      ? "bg-red-500/15 text-red-400 group-hover:bg-red-500/25 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]"
      : "bg-purple/15 text-lavender group-hover:bg-purple/25 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]";

  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 backdrop-blur-xl transition-all duration-300 neon-border ${glowClass}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple/5 via-transparent to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 ${iconBg}`}
        >
          <Icon size={24} strokeWidth={1.75} />
        </div>
        <h3 className="mt-4 text-base sm:text-lg font-semibold text-white">
          {title}
        </h3>
        <p className="mt-2 text-sm text-white/55 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.article>
  );
}
