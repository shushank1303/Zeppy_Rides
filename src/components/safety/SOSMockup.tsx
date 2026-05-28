"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Headphones, MapPin, Siren } from "lucide-react";
import { SOS_NOTIFICATIONS } from "@/lib/constants";
import { useEffect, useState } from "react";

const notificationIcons = {
  AlertTriangle,
  MapPin,
  Headphones,
};

export function SOSMockup() {
  const [activeNotif, setActiveNotif] = useState(0);
  const [sosPressed, setSosPressed] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNotif((prev) => (prev + 1) % SOS_NOTIFICATIONS.length);
      setSosPressed(true);
      setTimeout(() => setSosPressed(false), 1200);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[300px] sm:max-w-[320px]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute -inset-12 rounded-full bg-red-600/10 blur-3xl animate-pulse-slow" />
      <div className="absolute -inset-8 rounded-full bg-purple/20 blur-3xl" />

      <AnimatePresence mode="wait">
        {SOS_NOTIFICATIONS.map((notif, i) => {
          if (i !== activeNotif) return null;
          const Icon =
            notificationIcons[
              notif.icon as keyof typeof notificationIcons
            ];
          return (
            <motion.div
              key={`${notif.text}-${activeNotif}`}
              initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.45 }}
              className="absolute -right-2 sm:-right-8 top-8 z-20 flex items-center gap-2.5 rounded-xl border border-red-500/40 bg-red-950/90 px-3.5 py-2.5 shadow-[0_0_24px_rgba(239,68,68,0.35)] backdrop-blur-xl"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500/20">
                {Icon && <Icon size={16} className="text-red-400" />}
              </div>
              <span className="text-xs font-semibold text-white whitespace-nowrap">
                {notif.text}
              </span>
            </motion.div>
          );
        })}
      </AnimatePresence>

      <motion.div
        className="absolute -left-4 sm:-left-10 bottom-24 z-20 rounded-xl border border-purple/40 bg-purple-950/90 px-3 py-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] backdrop-blur-xl"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <p className="text-[10px] text-lavender/80">Ride Status</p>
        <p className="text-xs font-semibold text-white">Protected</p>
      </motion.div>

      <div className="relative rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-zinc-900 to-[#0a0014] p-2 shadow-2xl shadow-red-900/20">
        <div className="absolute top-3 left-1/2 -translate-x-1/2 h-5 w-20 rounded-full bg-black/80 z-10" />

        <div className="relative overflow-hidden rounded-[2rem] aspect-[9/18] bg-[#0c0018]">
          <div className="absolute inset-0 safety-mesh-gradient opacity-80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.15),transparent_70%)]" />

          <div className="relative z-10 flex flex-col h-full p-4 pt-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold tracking-widest text-white/90">
                SAFETY MODE
              </span>
              <motion.span
                className="flex items-center gap-1 rounded-full bg-red-500/20 px-2 py-0.5 text-[8px] font-medium text-red-400 border border-red-500/30"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                LIVE
              </motion.span>
            </div>

            <div className="flex-1 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm mb-4 relative overflow-hidden">
              <div className="absolute inset-0 opacity-40">
                <svg className="w-full h-full" viewBox="0 0 200 200" preserveAspectRatio="none">
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(124,58,237,0.15)" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-purple shadow-[0_0_12px_rgba(124,58,237,0.8)]"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-16 w-16 rounded-full border border-purple/30"
                animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>

            <div className="flex flex-col items-center pb-4">
              <p className="text-[10px] text-white/50 mb-3 tracking-wide uppercase">
                Hold for emergency
              </p>

              <div className="relative flex items-center justify-center">
                <motion.div
                  className="absolute h-28 w-28 rounded-full border-2 border-red-500/50"
                  animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                />
                <motion.div
                  className="absolute h-24 w-24 rounded-full border border-red-400/40"
                  animate={{ scale: [1, 1.4], opacity: [0.5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.3 }}
                />

                <motion.button
                  type="button"
                  className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 shadow-[0_0_40px_rgba(239,68,68,0.6),inset_0_2px_4px_rgba(255,255,255,0.2)] border-2 border-red-400/50"
                  animate={
                    sosPressed
                      ? { scale: [1, 0.92, 1.05, 1] }
                      : { scale: [1, 1.02, 1] }
                  }
                  transition={
                    sosPressed
                      ? { duration: 0.4 }
                      : { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }
                  whileHover={{ scale: 1.05 }}
                  aria-label="SOS Emergency Button"
                >
                  <Siren size={32} className="text-white drop-shadow-lg" />
                </motion.button>
              </div>

              <motion.p
                className="mt-3 text-[9px] font-medium text-red-400/90 tracking-wider"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                SOS READY
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
