"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const phoneFloat = {
  y: [0, -16, 0],
  rotateY: [-8, 8, -8],
  rotateX: [4, -4, 4],
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

/** Intrinsic ratio of hero-app-screen.png (473×1024) — screen-only UI, no device frame */
const SCREEN_ASPECT = 473 / 1024;

export function PhoneMockup() {
  return (
    <motion.div
      className="relative perspective-[1200px]"
      style={{ perspective: 1200 }}
      animate={phoneFloat}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      <div
        className="relative mx-auto w-[260px] sm:w-[280px] lg:w-[300px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute -inset-8 rounded-[3rem] bg-purple/20 blur-3xl" />

        <div className="group relative rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-zinc-800 to-zinc-950 p-2 shadow-2xl shadow-purple/20 transition-shadow duration-500 hover:shadow-[0_0_48px_rgba(124,58,237,0.35)]">
          <div className="absolute top-3 left-1/2 -translate-x-1/2 h-5 w-24 rounded-full bg-black/80 z-30" />

          <div
            className="relative w-full overflow-hidden rounded-[2rem] bg-[#080810]"
            style={{ aspectRatio: SCREEN_ASPECT }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              <Image
                src="/hero-app-screen.png"
                alt="Zeppy Rides app — book a safe bike taxi ride"
                fill
                sizes="(max-width: 768px) 260px, 300px"
                className="object-cover object-center"
                priority
              />
            </motion.div>

            <div
              className="absolute inset-0 pointer-events-none rounded-[2rem] ring-1 ring-inset ring-white/10"
              aria-hidden
            />
            <div
              className="absolute inset-0 pointer-events-none rounded-[2rem] bg-gradient-to-br from-purple/[0.06] via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"
              aria-hidden
            />
          </div>
        </div>

        <div
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 h-4 w-3/4 rounded-[100%] bg-purple/30 blur-xl"
          aria-hidden
        />
      </div>
    </motion.div>
  );
}
