"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  motionProps?: HTMLMotionProps<"div">;
  label?: string;
}

const sizes = {
  sm: "w-[160px] sm:w-[180px]",
  md: "w-[200px] sm:w-[220px]",
  lg: "w-[240px] sm:w-[260px]",
};

export function PhoneFrame({
  children,
  className = "",
  size = "md",
  motionProps,
  label,
}: PhoneFrameProps) {
  const content = (
    <>
      <div className="absolute -inset-6 rounded-[3rem] bg-purple/25 blur-2xl opacity-60 animate-glow-pulse" />
      <div className="relative rounded-[2rem] sm:rounded-[2.25rem] border border-white/10 bg-gradient-to-b from-zinc-800/90 to-zinc-950 p-1.5 sm:p-2 shadow-2xl shadow-purple/25">
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 h-4 w-16 sm:w-20 rounded-full bg-black/90 z-10" />
        <div className="relative overflow-hidden rounded-[1.6rem] sm:rounded-[1.85rem] aspect-[9/19] bg-[#0a0014]">
          {children}
        </div>
        <div className="absolute inset-x-4 top-0 h-1/3 rounded-t-[1.85rem] bg-gradient-to-b from-white/8 to-transparent pointer-events-none" />
      </div>
      <div
        className="absolute -bottom-3 left-1/2 -translate-x-1/2 h-3 w-[70%] rounded-[100%] bg-purple/40 blur-lg opacity-70"
        aria-hidden
      />
      {label && (
        <p className="mt-4 text-center text-xs font-medium text-white/50 tracking-wide">
          {label}
        </p>
      )}
    </>
  );

  if (motionProps) {
    return (
      <motion.div
        className={`relative [transform-style:preserve-3d] ${sizes[size]} ${className}`}
        {...motionProps}
      >
        {content}
      </motion.div>
    );
  }

  return (
    <div className={`relative [transform-style:preserve-3d] ${sizes[size]} ${className}`}>
      {content}
    </div>
  );
}
