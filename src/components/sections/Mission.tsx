"use client";

import { motion } from "framer-motion";
import { Heart, Quote, Users } from "lucide-react";
import {
  COMMUNITY_PILLARS,
  FOUNDER_MESSAGE,
  MISSION_STATS,
} from "@/lib/constants";
import { fadeInUp, slideInLeft, staggerContainer } from "@/lib/animations";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MissionImage } from "@/components/mission/MissionImage";

export function Mission() {
  return (
    <section
      id="mission"
      className="relative section-padding overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 bg-[#030014]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#08001a] via-[#030014] to-[#060018]" />

      <motion.div
        className="absolute top-0 right-0 h-[500px] w-[600px] rounded-full bg-purple/20 blur-[130px]"
        animate={{ opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 h-[400px] w-[500px] rounded-full bg-violet-700/15 blur-[110px]"
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 mission-section-gradient pointer-events-none" />

      <div className="relative section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center mb-20 sm:mb-28">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-purple/30 bg-purple/10 px-4 py-1.5 text-sm font-medium text-lavender mb-8">
              <Heart size={14} className="text-purple" />
              Our Mission
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-white">
              Built for Women's{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender via-purple to-violet-400">
                Safety and Comfort
              </span>
            </h2>
            <p className="mt-8 text-xl sm:text-2xl text-white/70 leading-relaxed font-light">
              Zeppy Rides is more than transportation.
            </p>
            <p className="mt-4 text-lg sm:text-xl text-white/50 leading-relaxed">
              It&apos;s a movement focused on safer mobility and economic
              empowerment for women.
            </p>
          </motion.div>

          <MissionImage />
        </div>

        <motion.blockquote
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12 lg:p-14 backdrop-blur-xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple/10 blur-3xl rounded-full" />
          <Quote size={48} className="text-purple/30 mb-6" strokeWidth={1} />
          <p className="relative text-xl sm:text-2xl lg:text-3xl text-white/85 leading-relaxed font-light italic max-w-4xl">
            &ldquo;{FOUNDER_MESSAGE.quote}&rdquo;
          </p>
          <footer className="relative mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-8 border-t border-white/10">
            <div>
              <cite className="not-italic text-lg font-semibold text-white">
                {FOUNDER_MESSAGE.name}
              </cite>
              <p className="text-sm text-lavender/80 mt-1">
                {FOUNDER_MESSAGE.title}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/40">
              <Users size={16} className="text-purple" />
              <span>Community-first · Women-led · Launching soon</span>
            </div>
          </footer>
        </motion.blockquote>

        <motion.div
          className="mt-20 sm:mt-28 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {MISSION_STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              className="text-center sm:text-left rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:p-7 backdrop-blur-sm hover:border-purple/30 transition-colors"
            >
              <p className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-lavender to-purple">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm sm:text-base font-semibold text-white">
                {stat.label}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-white/45 leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-20 sm:mt-28"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              A community that lifts every woman
            </h3>
            <p className="mt-3 text-white/50">
              Zeppy isn&apos;t just about getting somewhere — it&apos;s about
              getting there with dignity, safety, and pride.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {COMMUNITY_PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                variants={fadeInUp}
                className="rounded-2xl border border-purple/15 bg-gradient-to-b from-purple/10 to-transparent p-7 sm:p-8"
              >
                <span className="text-3xl font-bold text-purple/40">
                  0{i + 1}
                </span>
                <h4 className="mt-4 text-lg font-semibold text-white">
                  {pillar.title}
                </h4>
                <p className="mt-2 text-sm text-white/50 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
