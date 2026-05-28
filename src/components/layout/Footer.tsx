"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  Mail,
  Share2,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

const SOCIAL_LINKS = [
  { icon: Globe, label: "Website", href: "/" },
  { icon: Share2, label: "Share Zeppy", href: "#" },
  { icon: Users, label: "Community", href: "/#mission" },
  { icon: Mail, label: "Email", href: "mailto:shushankrajofficial13@gmail.com" },
] as const;

const LEGAL_LINKS = [
  { label: "Safety Policy", href: "#safety" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#030014] border-t border-white/5">
      <div className="absolute inset-0 footer-glow pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-purple/50 to-transparent" />

      <div className="relative section-container py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <Image
                src="/logo.png"
                alt="Zeppy Rides"
                width={44}
                height={44}
                className="h-11 w-11 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div>
                <span className="font-[family-name:var(--font-poppins)] text-xl font-bold text-white block">
                  Zeppy Rides
                </span>
                <span className="text-xs text-white/40 tracking-wide">
                  Coming Soon
                </span>
              </div>
            </Link>

            <p className="mt-5 text-sm leading-relaxed text-white/45 max-w-sm">
              India&apos;s women-led bike taxi platform — safe, affordable mobility
              built for women, by women. Launching soon.
            </p>

            <motion.span
              className="inline-flex items-center gap-2 mt-5 rounded-full border border-purple/35 bg-purple/10 px-4 py-1.5 text-xs font-semibold text-lavender tracking-wide"
              whileHover={{ boxShadow: "0 0 24px rgba(124, 58, 237, 0.35)" }}
            >
              <Sparkles size={12} className="text-purple" />
              Launching Soon
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-purple" />
              </span>
            </motion.span>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-white mb-5 tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
              <li>
                <FooterLink href="#early-access">Join Waitlist</FooterLink>
              </li>
              <li>
                <FooterLink href="/coming-soon">Download App</FooterLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-white mb-5 tracking-wide">
              Safety
            </h4>
            <ul className="space-y-3">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>
                    {link.label === "Safety Policy" && (
                      <Shield size={14} className="inline mr-1.5 -mt-0.5 opacity-70" />
                    )}
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-white mb-5 tracking-wide">
              Contact
            </h4>
            <motion.a
              href="mailto:shushankrajofficial13@gmail.com"
              className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-lavender transition-colors duration-300 group"
              whileHover={{ x: 2 }}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 group-hover:border-purple/40 group-hover:shadow-[0_0_16px_rgba(124,58,237,0.25)] transition-all duration-300">
                <Mail size={16} className="text-lavender" />
              </span>
              <span>shushankrajofficial13@gmail.com</span>
            </motion.a>

            <div className="mt-8">
              <h4 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-white mb-4 tracking-wide">
                Follow Us
              </h4>
              <div className="flex gap-2">
                {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/50 hover:text-lavender hover:border-purple/40 transition-colors duration-300"
                    whileHover={{
                      y: -3,
                      boxShadow: "0 0 20px rgba(124, 58, 237, 0.3)",
                    }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <Icon size={17} strokeWidth={1.5} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/35">
            © {year} Zeppy Rides. All rights reserved.
          </p>
          <p className="text-xs text-white/30 text-center sm:text-right">
            Made with care, for women everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      className="inline-block text-sm text-white/45 hover:text-lavender transition-colors duration-300"
      whileHover={{ x: 4 }}
    >
      {children}
    </motion.a>
  );
}
