"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bell,
  Globe,
  Mail,
  Share2,
  Users,
} from "lucide-react";
import { ComingSoonBackground } from "@/components/coming-soon/ComingSoonBackground";

function ScooterIllustration() {
  return (
    <motion.div
      className="relative mx-auto mb-8 sm:mb-10"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-0 rounded-full bg-purple/35 blur-3xl"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [1.2, 1.5, 1.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <div className="relative rounded-3xl border border-purple/30 bg-white/[0.06] p-6 sm:p-8 backdrop-blur-2xl shadow-[0_0_80px_rgba(124,58,237,0.35)]">
          <Image
            src="/logo.png"
            alt="Zeppy Rides"
            width={280}
            height={280}
            className="w-40 sm:w-52 h-auto object-contain mx-auto drop-shadow-[0_12px_32px_rgba(124,58,237,0.4)]"
            priority
          />
        </div>
        <motion.div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-4 w-36 rounded-[100%] bg-purple/50 blur-lg"
          animate={{ scaleX: [0.85, 1.15, 0.85], opacity: [0.4, 0.75, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      <motion.div
        className="absolute -left-6 top-1/2 h-0.5 w-20 rounded-full bg-gradient-to-r from-transparent to-purple/70"
        animate={{ x: [-24, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.div
        className="absolute -right-6 top-1/3 h-0.5 w-16 rounded-full bg-gradient-to-l from-transparent to-lavender/60"
        animate={{ x: [24, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
      />
    </motion.div>
  );
}

function LoadingRing() {
  return (
    <motion.div
      className="flex justify-center mt-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        className="relative h-10 w-10"
      >
        <div className="absolute inset-0 rounded-full border-2 border-purple/15" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-purple border-r-lavender/80" />
      </motion.div>
    </motion.div>
  );
}

const SOCIAL_LINKS = [
  { icon: Globe, label: "Website", href: "/" },
  { icon: Share2, label: "Share", href: "#" },
  { icon: Users, label: "Community", href: "/#mission" },
  { icon: Mail, label: "Contact", href: "mailto:hello@zeppyrides.com" },
];

export default function ComingSoonPage() {
  const [email, setEmail] = useState("");
  const [notified, setNotified] = useState(false);

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setNotified(true);
  };

  return (
    <div className="relative min-h-screen min-h-[100dvh] flex flex-col overflow-hidden">
      <ComingSoonBackground />

      <motion.header
        className="relative z-20 p-5 sm:p-6"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white transition-colors group"
        >
          <ArrowLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to home
        </Link>
      </motion.header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pb-12 sm:pb-16 -mt-8">
        <div className="w-full max-w-2xl mx-auto text-center">
          <ScooterIllustration />

          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            We Are{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender via-purple to-violet-400">
              Coming Soon
            </span>
          </motion.h1>

          <motion.p
            className="mt-4 text-base sm:text-lg text-white/55 leading-relaxed max-w-md mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Zeppy Rides is preparing a safer ride experience for women across
            India.
          </motion.p>

          <LoadingRing />

          <motion.form
            onSubmit={handleNotify}
            className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Notify me at your email"
              disabled={notified}
              className="waitlist-input flex-1 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-white text-sm placeholder:text-white/35 outline-none transition-all duration-300 disabled:opacity-60"
              aria-label="Email for launch notification"
            />
            <motion.button
              type="submit"
              disabled={notified}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple to-purple-dark px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple/40 disabled:opacity-80"
              whileHover={{ scale: notified ? 1 : 1.03, boxShadow: "0 0 36px rgba(124,58,237,0.45)" }}
              whileTap={{ scale: notified ? 1 : 0.98 }}
            >
              <Bell size={16} />
              {notified ? "You're notified!" : "Notify Me"}
            </motion.button>
          </motion.form>

          {notified && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-3 text-sm text-lavender"
            >
              We&apos;ll email you when Zeppy launches.
            </motion.p>
          )}

          <motion.div
            className="mt-12 flex items-center justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/60 backdrop-blur-sm hover:border-purple/40 hover:text-lavender hover:shadow-[0_0_24px_rgba(124,58,237,0.3)] transition-all duration-300"
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon size={18} strokeWidth={1.5} />
              </motion.a>
            ))}
          </motion.div>

          <motion.p
            className="mt-8 text-xs text-white/30 tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            © {new Date().getFullYear()} Zeppy Rides · Launching Soon
          </motion.p>
        </div>
      </main>
    </div>
  );
}
