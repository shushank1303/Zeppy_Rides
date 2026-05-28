"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Stats() {
  return (
    <section className="section-dark py-16 sm:py-20 border-y border-white/[0.04]">
      <div className="section-container">
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              whileHover={{ y: -2 }}
              className="text-center glass-panel rounded-2xl py-8 px-4"
            >
              <p className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-lavender to-purple">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-white/55 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
