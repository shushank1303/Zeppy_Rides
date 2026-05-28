"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { fadeInUp } from "@/lib/animations";

type BentoSize = "large" | "wide" | "medium" | "small";

interface BentoCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  size: BentoSize;
}

const sizeClasses: Record<BentoSize, string> = {
  large:
    "md:col-span-2 md:row-span-2 lg:col-span-2 lg:row-span-2 min-h-[280px] md:min-h-[320px] lg:min-h-0",
  wide: "md:col-span-2 lg:col-span-2 min-h-[200px]",
  medium: "md:col-span-1 lg:col-span-2 min-h-[200px]",
  small: "md:col-span-1 lg:col-span-1 min-h-[180px]",
};

export function BentoCard({
  icon: Icon,
  title,
  description,
  size,
}: BentoCardProps) {
  const isLarge = size === "large";

  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
      className={`group relative overflow-hidden rounded-3xl border border-purple/20 bg-white/[0.03] p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 bento-glow ${sizeClasses[size]}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-purple/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative flex h-full flex-col">
        <div
          className={`flex items-center justify-center rounded-2xl border border-purple/20 bg-purple/10 text-lavender transition-all duration-300 group-hover:border-purple/50 group-hover:shadow-[0_0_24px_rgba(124,58,237,0.35)] ${
            isLarge ? "h-14 w-14" : "h-11 w-11"
          }`}
        >
          <Icon size={isLarge ? 26 : 20} strokeWidth={1.5} />
        </div>

        <h3
          className={`mt-5 font-semibold text-white leading-snug ${
            isLarge ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
          }`}
        >
          {title}
        </h3>
        <p
          className={`mt-2 text-white/50 leading-relaxed ${
            isLarge ? "text-sm sm:text-base max-w-sm" : "text-sm"
          }`}
        >
          {description}
        </p>

        {isLarge && (
          <div className="mt-auto pt-6 flex items-center gap-2">
            <span className="h-px flex-1 bg-gradient-to-r from-purple/50 to-transparent" />
            <span className="text-xs font-medium tracking-widest text-purple/80 uppercase">
              Launching Soon
            </span>
          </div>
        )}
      </div>
    </motion.article>
  );
}
