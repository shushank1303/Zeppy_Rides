"use client";

import { motion } from "framer-motion";

export function AmbientGradients() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute -top-[20%] left-[10%] h-[50vh] w-[50vw] max-w-xl rounded-full bg-purple/10 blur-[120px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[40%] -right-[10%] h-[45vh] w-[45vw] max-w-lg rounded-full bg-violet-600/8 blur-[100px]"
        animate={{ x: [0, -50, 0], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-[15%] left-[30%] h-[40vh] w-[40vw] rounded-full bg-purple/8 blur-[90px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
