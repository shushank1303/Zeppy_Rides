"use client";

import { motion } from "framer-motion";
import { Bike } from "lucide-react";

const items = [
  { top: "12%", left: "8%", size: 28, duration: 5, delay: 0 },
  { top: "65%", left: "5%", size: 22, duration: 6, delay: 1 },
  { top: "20%", right: "6%", size: 24, duration: 7, delay: 0.5 },
  { top: "70%", right: "10%", size: 20, duration: 5.5, delay: 1.5 },
];

export function FloatingScooters() {
  return (
    <>
      {items.map((item, i) => (
        <motion.div
          key={i}
          className="absolute hidden sm:flex items-center justify-center rounded-2xl border border-purple/20 bg-purple/10 backdrop-blur-md text-lavender/80"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            width: item.size + 20,
            height: item.size + 20,
          }}
          animate={{
            y: [0, -12, 0],
            rotate: [-5, 5, -5],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Bike size={item.size} strokeWidth={1.5} />
        </motion.div>
      ))}
    </>
  );
}
