"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Testimonials() {
  return (
    <section id="testimonials" className="section-dark-alt section-padding scroll-mt-24">
      <div className="section-container">
        <SectionHeading
          badge="Vision"
          title="Built for the women who move our cities"
          subtitle="Stories from our community — riders and captains shaping safer mobility together."
        />

        <motion.div
          className="grid md:grid-cols-3 gap-5 lg:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {TESTIMONIALS.map((item) => (
            <motion.blockquote
              key={item.name}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="glass-panel rounded-3xl p-7 sm:p-8"
            >
              <Quote size={28} className="text-purple/40 mb-4" strokeWidth={1.5} />
              <p className="text-white/75 text-sm leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 pt-5 border-t border-white/[0.06]">
                <cite className="not-italic">
                  <p className="font-semibold text-white text-sm">{item.name}</p>
                  <p className="text-xs text-white/40 mt-0.5">{item.role}</p>
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
