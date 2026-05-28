"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PhoneFrame } from "./PhoneFrame";
import { AppScreen, type ScreenType } from "./AppScreens";

interface PreviewPhoneProps {
  type: ScreenType;
  label: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  floatDelay?: number;
  parallaxOffset?: number;
  rotate?: number;
  zIndex?: number;
}

export function PreviewPhone({
  type,
  label,
  size = "md",
  className = "",
  floatDelay = 0,
  parallaxOffset = 0,
  rotate = 0,
  zIndex = 1,
}: PreviewPhoneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [parallaxOffset, -parallaxOffset]);

  return (
    <motion.div
      ref={ref}
      style={{ y, zIndex, rotate }}
      className={className}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <PhoneFrame
        size={size}
        label={label}
        motionProps={{
          animate: {
            y: [0, -12, 0],
          },
          transition: {
            duration: 5 + floatDelay,
            delay: floatDelay,
            repeat: Infinity,
            ease: "easeInOut",
          },
          whileHover: { scale: 1.05, transition: { duration: 0.3 } },
        }}
      >
        <AppScreen type={type} />
      </PhoneFrame>
    </motion.div>
  );
}
