"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const floatAnimation = {
  y: [0, -10, 0],
  transition: {
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export function MissionImage() {
  return (
    <motion.div
      className="relative w-full"
      initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute -inset-4 rounded-[2rem] bg-purple/25 blur-3xl opacity-60"
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [0.98, 1.02, 0.98] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <motion.div
        animate={floatAnimation}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="group relative overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-xl shadow-[0_24px_64px_rgba(0,0,0,0.45),0_0_48px_rgba(124,58,237,0.15)]"
      >
        <div className="relative aspect-[5/6] sm:aspect-[4/5] lg:aspect-[5/6] overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] bg-[#050018]">
          <Image
            src="/mission-captain.png"
            alt="Zeppy Rides captain in branded gear, ready to serve women riders"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
            className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/75 via-[#030014]/20 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-br from-purple/10 via-transparent to-transparent pointer-events-none opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[1.5rem] sm:rounded-[1.75rem] pointer-events-none" />
        </div>
      </motion.div>

      <div
        className="absolute -bottom-3 left-1/2 -translate-x-1/2 h-4 w-[85%] rounded-[100%] bg-purple/30 blur-xl opacity-70"
        aria-hidden
      />
    </motion.div>
  );
}
