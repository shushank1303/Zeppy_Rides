"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav
        className={`transition-all duration-300 ${
          scrolled ? "glass-nav-dark-scrolled" : "glass-nav-dark"
        }`}
      >
        <div className="section-container flex items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/logo.png"
              alt="Zeppy Rides"
              width={44}
              height={44}
              className="h-10 w-10 sm:h-11 sm:w-11 object-contain transition-transform group-hover:scale-105"
              priority
            />
            <span className="font-[family-name:var(--font-poppins)] text-xl font-bold text-white">
              Zeppy<span className="text-lavender"> Rides</span>
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-white/60 hover:text-lavender transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/coming-soon"
              className="text-sm font-medium text-white/70 hover:text-white px-4 py-2 rounded-full hover:bg-white/5 transition-colors"
            >
              Download App
            </Link>
            <Link
              href="#early-access"
              className="text-sm font-semibold text-white bg-purple px-5 py-2.5 rounded-full hover:bg-purple-dark shadow-lg shadow-purple/30 hover:shadow-purple/50 transition-all"
            >
              Get Early Access
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 top-[60px] z-40 bg-[#030014]/98 backdrop-blur-xl border-t border-white/5"
          >
            <ul className="flex flex-col gap-1 p-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block py-3 px-4 text-lg font-medium text-white/90 hover:text-lavender rounded-xl hover:bg-white/5"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-4 flex flex-col gap-3">
                <Link
                  href="/coming-soon"
                  className="block text-center py-3.5 rounded-full border border-white/20 text-white font-medium hover:bg-white/5"
                  onClick={() => setMobileOpen(false)}
                >
                  Download App
                </Link>
                <Link
                  href="#early-access"
                  className="block text-center py-3.5 rounded-full bg-purple text-white font-semibold shadow-lg shadow-purple/30"
                  onClick={() => setMobileOpen(false)}
                >
                  Get Early Access
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
