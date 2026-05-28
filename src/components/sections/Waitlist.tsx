"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Rocket, Sparkles } from "lucide-react";
import { WaitlistParticles } from "@/components/waitlist/WaitlistParticles";
import { fadeInUp } from "@/lib/animations";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section
      id="early-access"
      className="relative section-padding overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 bg-[#030014]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050018] via-[#030014] to-[#08001a]" />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[700px] rounded-full bg-purple/20 blur-[120px]"
        animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <WaitlistParticles />

      <div className="relative section-container max-w-4xl">
        <motion.div
          className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-purple/30 bg-white/[0.04] p-8 sm:p-12 lg:p-16 backdrop-blur-2xl waitlist-card-glow"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple/15 via-transparent to-violet-900/10 pointer-events-none" />
          <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-purple/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl pointer-events-none" />

          <div className="relative text-center">
            <motion.span
              className="inline-flex items-center gap-2 rounded-full border border-purple/40 bg-purple/10 px-4 py-1.5 text-sm font-medium text-lavender mb-6"
              variants={fadeInUp}
            >
              <Rocket size={14} />
              Join The Waitlist
            </motion.span>

            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              Be The First To Ride{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender via-purple to-violet-400">
                With Zeppy
              </span>
            </motion.h2>

            <motion.p
              className="mt-4 text-lg text-white/55 max-w-lg mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Get early access when Zeppy Rides launches in your city.
            </motion.p>

            <motion.form
              onSubmit={handleSubmit}
              className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="relative flex-1 group">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  disabled={submitted}
                  className="waitlist-input w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-white/35 outline-none transition-all duration-300 disabled:opacity-60"
                  aria-label="Email address"
                />
              </div>
              <motion.button
                type="submit"
                disabled={submitted}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple to-purple-dark px-8 py-4 font-semibold text-white shadow-lg shadow-purple/40 disabled:opacity-80 disabled:cursor-not-allowed whitespace-nowrap"
                whileHover={{ scale: submitted ? 1 : 1.03, boxShadow: "0 0 40px rgba(124, 58, 237, 0.5)" }}
                whileTap={{ scale: submitted ? 1 : 0.98 }}
              >
                {submitted ? "You're on the list!" : "Join Waitlist"}
                {!submitted && <ArrowRight size={18} />}
              </motion.button>
            </motion.form>

            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-sm text-lavender"
              >
                We&apos;ll notify you the moment Zeppy launches in your city.
              </motion.p>
            )}

            <motion.div
              className="mt-8 flex items-center justify-center gap-2 text-sm text-white/40"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <Sparkles size={14} className="text-purple" />
              <span className="font-medium tracking-wide uppercase text-xs sm:text-sm">
                Launching Soon
              </span>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-purple" />
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
