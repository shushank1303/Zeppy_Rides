"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  MapPin,
  Navigation,
  Shield,
  ShieldCheck,
  Siren,
  Star,
  User,
} from "lucide-react";

export type ScreenType =
  | "booking"
  | "tracking"
  | "sos"
  | "captain"
  | "home";

interface AppScreenProps {
  type: ScreenType;
}

export function AppScreen({ type }: AppScreenProps) {
  const base = (
    <div className="absolute inset-0 bg-gradient-to-b from-[#12061f] to-[#0a0014]" />
  );

  if (type === "booking") {
    return (
      <>
        {base}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.2),transparent_65%)]" />
        <div className="relative z-10 p-3 pt-8 h-full flex flex-col">
          <p className="text-[9px] font-bold tracking-widest text-lavender/90 mb-3">
            BOOK A RIDE
          </p>
          <div className="space-y-2">
            <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 backdrop-blur-sm">
              <p className="text-[8px] text-white/40 mb-1">Pickup</p>
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-green-400" />
                <p className="text-[10px] text-white/90 font-medium truncate">
                  Koramangala 5th Block
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 backdrop-blur-sm">
              <p className="text-[8px] text-white/40 mb-1">Drop-off</p>
              <div className="flex items-center gap-1.5">
                <MapPin size={10} className="text-purple shrink-0" />
                <p className="text-[10px] text-white/90 font-medium truncate">
                  MG Road Metro
                </p>
              </div>
            </div>
          </div>
          <div className="mt-3 flex-1 rounded-xl border border-dashed border-purple/30 bg-purple/5 flex items-center justify-center">
            <Image
              src="/logo.png"
              alt=""
              width={100}
              height={100}
              className="w-20 opacity-90"
            />
          </div>
          <motion.div
            className="mt-2 rounded-xl bg-purple py-2.5 text-center text-[10px] font-bold text-white shadow-lg shadow-purple/40"
            animate={{ boxShadow: ["0 0 20px rgba(124,58,237,0.3)", "0 0 32px rgba(124,58,237,0.5)", "0 0 20px rgba(124,58,237,0.3)"] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Book Zeppy Ride
          </motion.div>
        </div>
      </>
    );
  }

  if (type === "tracking") {
    return (
      <>
        {base}
        <div className="absolute inset-0 opacity-60">
          <svg className="w-full h-full" viewBox="0 0 200 280" preserveAspectRatio="none">
            <path
              d="M30 220 Q80 180 120 140 T170 60"
              fill="none"
              stroke="rgba(124,58,237,0.6)"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
          </svg>
        </div>
        <div className="relative z-10 p-3 pt-8 h-full flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[9px] font-bold tracking-widest text-lavender/90">
              LIVE TRACKING
            </p>
            <span className="flex items-center gap-1 text-[8px] text-green-400">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
              Live
            </span>
          </div>
          <div className="flex-1 relative rounded-xl border border-white/10 bg-white/5 overflow-hidden">
            <motion.div
              className="absolute top-1/3 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-purple shadow-[0_0_12px_rgba(124,58,237,1)]"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <Navigation
              size={14}
              className="absolute bottom-3 right-3 text-lavender/60"
            />
          </div>
          <div className="mt-2 rounded-xl bg-white/5 border border-white/10 p-2 backdrop-blur-sm">
            <p className="text-[8px] text-white/40">ETA</p>
            <p className="text-sm font-bold text-white">4 min</p>
          </div>
        </div>
      </>
    );
  }

  if (type === "sos") {
    return (
      <>
        {base}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(239,68,68,0.15),transparent_60%)]" />
        <div className="relative z-10 p-3 pt-8 h-full flex flex-col items-center">
          <p className="text-[9px] font-bold tracking-widest text-red-400/90 mb-auto">
            SAFETY CENTER
          </p>
          <div className="relative flex items-center justify-center my-auto">
            <motion.div
              className="absolute h-16 w-16 rounded-full border-2 border-red-500/40"
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 shadow-[0_0_30px_rgba(239,68,68,0.5)]">
              <Siren size={24} className="text-white" />
            </div>
          </div>
          <p className="text-[9px] text-red-400/80 font-medium mb-2">SOS READY</p>
          <div className="w-full rounded-lg bg-red-500/10 border border-red-500/20 px-2 py-1.5 text-[8px] text-red-300/80 text-center">
            Hold for emergency
          </div>
        </div>
      </>
    );
  }

  if (type === "captain") {
    return (
      <>
        {base}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.18),transparent_60%)]" />
        <div className="relative z-10 p-3 pt-8 h-full flex flex-col items-center">
          <p className="text-[9px] font-bold tracking-widest text-lavender/90 mb-3 w-full text-left">
            YOUR CAPTAIN
          </p>
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-purple/40 to-lavender/20 border-2 border-purple/50 flex items-center justify-center">
            <User size={28} className="text-lavender" />
          </div>
          <p className="mt-2 text-sm font-bold text-white">Priya M.</p>
          <div className="flex items-center gap-1 mt-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={10} className="fill-amber-400 text-amber-400" />
            ))}
            <span className="text-[9px] text-white/60 ml-1">4.9</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 rounded-full bg-purple/20 border border-purple/30 px-2.5 py-1">
            <ShieldCheck size={12} className="text-lavender" />
            <span className="text-[8px] font-medium text-lavender">
              Verified Female Captain
            </span>
          </div>
          <div className="mt-auto w-full rounded-xl bg-white/5 border border-white/10 p-2 flex items-center gap-2">
            <Shield size={12} className="text-purple shrink-0" />
            <p className="text-[8px] text-white/60">500+ safe rides completed</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {base}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.2),transparent_70%)]" />
      <div className="relative z-10 p-3 pt-8 h-full flex flex-col items-center justify-center">
        <Image
          src="/logo.png"
          alt="Zeppy"
          width={120}
          height={120}
          className="w-24 mb-3"
        />
        <p className="text-xs font-bold text-white">Zeppy Rides</p>
        <p className="text-[9px] text-lavender/70 mt-1">Coming Soon</p>
      </div>
    </>
  );
}
