"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Apple, PlayCircle, Smartphone } from "lucide-react";
import { PreviewPhone } from "@/components/app-preview/PreviewPhone";
import { fadeInUp } from "@/lib/animations";

function AppPreviewBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[#020010]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0020] via-[#030014] to-[#050018]" />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[900px] rounded-full bg-purple/15 blur-[140px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 app-preview-gradient" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(3,0,20,0.8)_100%)]" />
    </div>
  );
}

export function AppPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      id="app-preview"
      ref={sectionRef}
      className="relative section-padding overflow-hidden scroll-mt-24"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <AppPreviewBackground />
      </motion.div>

      <div className="relative section-container">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-20"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-purple/30 bg-purple/10 px-4 py-1.5 text-sm font-medium text-lavender mb-6">
            <Smartphone size={14} />
            App Preview
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            A glimpse of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender via-purple to-violet-400">
              what&apos;s coming
            </span>
          </h2>
          <p className="mt-4 text-lg text-white/50 leading-relaxed">
            The Zeppy Rides app isn&apos;t live yet — but here&apos;s a sneak
            peek at the experience we&apos;re building for you.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-5xl min-h-[520px] sm:min-h-[580px] lg:min-h-[620px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="h-64 w-64 sm:h-80 sm:w-80 rounded-full border border-purple/20 bg-purple/5"
              animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="relative flex items-center justify-center perspective-[1400px]">
            <PreviewPhone
              type="tracking"
              label="Live Tracking"
              size="sm"
              className="absolute left-0 sm:left-[2%] top-[8%] sm:top-[12%] hidden sm:block"
              floatDelay={0.5}
              parallaxOffset={40}
              rotate={-12}
              zIndex={2}
            />
            <PreviewPhone
              type="sos"
              label="SOS Safety"
              size="sm"
              className="absolute right-0 sm:right-[2%] top-[8%] sm:top-[12%] hidden sm:block"
              floatDelay={1}
              parallaxOffset={50}
              rotate={12}
              zIndex={2}
            />
            <PreviewPhone
              type="captain"
              label="Captain Profile"
              size="sm"
              className="absolute left-[5%] bottom-[5%] hidden md:block"
              floatDelay={1.5}
              parallaxOffset={35}
              rotate={-8}
              zIndex={3}
            />
            <PreviewPhone
              type="home"
              label="Home"
              size="sm"
              className="absolute right-[5%] bottom-[5%] hidden md:block"
              floatDelay={0.8}
              parallaxOffset={45}
              rotate={8}
              zIndex={3}
            />

            <PreviewPhone
              type="booking"
              label="Ride Booking"
              size="lg"
              className="relative z-10"
              floatDelay={0}
              parallaxOffset={25}
              zIndex={10}
            />
          </div>

          <motion.div
            className="mt-8 sm:mt-0 sm:absolute sm:bottom-0 sm:left-1/2 sm:-translate-x-1/2 flex sm:hidden justify-center gap-4 overflow-x-auto pb-2 px-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {(
              [
                ["tracking", "Tracking"],
                ["sos", "SOS"],
                ["captain", "Captain"],
              ] as const
            ).map(([type, label]) => (
              <div key={type} className="shrink-0 scale-90">
                <PreviewPhone
                  type={type}
                  label={label}
                  size="sm"
                  floatDelay={0.3}
                  parallaxOffset={0}
                />
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="mt-16 sm:mt-20 flex flex-col items-center"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-sm text-white/40 mb-6">
            Launching soon on iOS & Android
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/coming-soon"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 text-white font-semibold backdrop-blur-xl hover:border-purple/40 hover:bg-purple/10 hover:shadow-[0_0_40px_rgba(124,58,237,0.3)] transition-all duration-300"
              >
                <Apple size={22} />
                App Store
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/coming-soon"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-purple/30 bg-purple/15 px-8 py-4 text-white font-semibold backdrop-blur-xl hover:border-purple/50 hover:bg-purple/25 hover:shadow-[0_0_40px_rgba(124,58,237,0.35)] transition-all duration-300"
              >
                <PlayCircle size={22} />
                Play Store
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
