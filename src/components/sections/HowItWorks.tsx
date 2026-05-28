"use client";

import { motion } from "framer-motion";
import { Smartphone, MapPinned, BadgeCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { STEPS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const stepIcons = [Smartphone, MapPinned, BadgeCheck];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-dark section-padding scroll-mt-24">
      <div className="section-container">
        <SectionHeading
          badge="How It Works"
          title="Your ride in three easy steps"
          subtitle="From booking to arrival — a seamless experience built for your busy life."
        />

        <motion.div
          className="relative grid md:grid-cols-3 gap-10 lg:gap-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div className="hidden md:block absolute top-[4.5rem] left-[18%] right-[18%] h-px bg-gradient-to-r from-transparent via-purple/40 to-transparent" />

          {STEPS.map((step, index) => {
            const Icon = stepIcons[index];
            return (
              <motion.div
                key={step.step}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="relative text-center glass-panel rounded-3xl p-8 sm:p-10"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple to-purple-dark text-white shadow-lg shadow-purple/30">
                  <Icon size={30} strokeWidth={1.5} />
                </div>
                <span className="mt-6 inline-block text-xs font-bold text-lavender tracking-[0.2em]">
                  STEP {step.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm text-white/50 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
