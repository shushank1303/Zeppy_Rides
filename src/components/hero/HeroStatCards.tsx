"use client";

import { motion } from "framer-motion";
import {
  Heart,
  MapPin,
  ShieldCheck,
  Siren,
  type LucideIcon,
} from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const STATS: { icon: LucideIcon; label: string; delay: number }[] = [
  { icon: Heart, label: "Women-first mobility", delay: 0 },
  { icon: Siren, label: "SOS Protected", delay: 0.1 },
  { icon: ShieldCheck, label: "Verified Captains", delay: 0.2 },
  { icon: MapPin, label: "Live Tracking", delay: 0.3 },
];

export function HeroStatCards() {
  return (
    <motion.div
      className="grid grid-cols-2 gap-3 sm:gap-4 max-w-md lg:max-w-none mx-auto lg:mx-0"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {STATS.map(({ icon: Icon, label, delay }) => (
        <motion.div
          key={label}
          variants={fadeInUp}
          transition={{ delay }}
          whileHover={{
            scale: 1.03,
            boxShadow: "0 0 32px rgba(124, 58, 237, 0.35)",
          }}
          className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 backdrop-blur-xl transition-shadow"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple/20 text-lavender group-hover:bg-purple/40 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.5)] transition-all">
            <Icon size={18} strokeWidth={1.75} />
          </div>
          <span className="text-xs sm:text-sm font-medium text-white/90 leading-tight">
            {label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}
