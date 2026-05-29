export const NAV_LINKS = [
  { label: "Why Zeppy", href: "#why-zeppy" },
  { label: "Mission", href: "#mission" },
  { label: "App", href: "#app-preview" },
  { label: "Safety", href: "#safety" },
] as const;

export const WHY_ZEPPY = [
  {
    icon: "Crown",
    title: "Women-led platform",
    description:
      "Designed exclusively for women who deserve safer, smarter, and more comfortable travel.",
    size: "large" as const,
  },
  {
    icon: "Heart",
    title: "Built exclusively for women riders",
    description:
      "Every detail — from booking to drop-off — is designed around the needs of women commuters.",
    size: "wide" as const,
  },
  {
    icon: "Radar",
    title: "Smart safety technology",
    description:
      "SOS, live tracking, and intelligent monitoring working together in one seamless app.",
    size: "small" as const,
  },
  {
    icon: "ShieldCheck",
    title: "Verified female captains",
    description:
      "Background-checked, trained, and verified — only women captains on every Zeppy ride.",
    size: "small" as const,
  },
  {
    icon: "IndianRupee",
    title: "Affordable city travel",
    description:
      "Premium safety without premium prices — everyday rides that fit your budget.",
    size: "medium" as const,
  },
  {
    icon: "Users",
    title: "Community-driven mobility",
    description:
      "A movement of riders and captains building safer cities, one trip at a time.",
    size: "medium" as const,
  },
] as const;

export const FEATURES = [
  {
    icon: "ShieldCheck",
    title: "Verified Female Captains",
    description:
      "Every captain is background-checked and verified — ride with women who understand your needs.",
  },
  {
    icon: "IndianRupee",
    title: "Affordable Fares",
    description:
      "Transparent, competitive pricing designed for everyday commutes without compromising quality.",
  },
  {
    icon: "Clock",
    title: "Reliable On-Time Rides",
    description:
      "Real-time tracking and smart routing so you reach work, home, or anywhere — on schedule.",
  },
  {
    icon: "MapPin",
    title: "Live Ride Tracking",
    description:
      "Share your trip with loved ones and follow every turn from pickup to drop-off.",
  },
  {
    icon: "Heart",
    title: "Built For Women",
    description:
      "A platform made for women, by women — designed around comfort, dignity, and peace of mind.",
  },
  {
    icon: "Sparkles",
    title: "Premium Experience",
    description:
      "Clean rides, courteous captains, and a polished app experience that feels truly premium.",
  },
] as const;

export const STEPS = [
  {
    step: "01",
    title: "Download the App",
    description: "Get Zeppy Rides on iOS or Android and create your account in minutes.",
  },
  {
    step: "02",
    title: "Book Your Ride",
    description: "Enter pickup and drop-off — we'll match you with a verified female captain.",
  },
  {
    step: "03",
    title: "Ride Safe & Arrive",
    description: "Track your ride live, pay seamlessly, and rate your experience.",
  },
] as const;

export const SAFETY_FEATURES = [
  {
    icon: "Siren",
    title: "Emergency SOS Button",
    description:
      "One-tap SOS instantly alerts our safety team and your trusted contacts.",
  },
  {
    icon: "MapPin",
    title: "Live Ride Tracking",
    description:
      "Real-time GPS sharing so family and friends follow every moment of your trip.",
  },
  {
    icon: "ShieldCheck",
    title: "Verified Female Captains",
    description:
      "Rigorous background checks — ride only with verified, trained women captains.",
  },
  {
    icon: "Radar",
    title: "Smart Safety Monitoring",
    description:
      "AI-powered route monitoring detects anomalies and triggers proactive alerts.",
  },
  {
    icon: "Users",
    title: "Trusted Emergency Contacts",
    description:
      "Add loved ones who receive instant alerts and live location during emergencies.",
  },
  {
    icon: "Moon",
    title: "Secure Night Rides",
    description:
      "Enhanced night-mode protocols with priority support and extra ride verification.",
  },
] as const;

export const MISSION_STATS = [
  { value: 100, suffix: "%", label: "Female captain fleet", description: "Every ride, every captain — women only." },
  { value: 24, suffix: "/7", label: "Safety commitment", description: "Round-the-clock support when we launch." },
  { value: 15, suffix: "+", label: "Cities on our roadmap", description: "Expanding across India, one city at a time." },
  { value: 1000, suffix: "+", label: "Women on the waitlist", description: "And growing every single day." },
] as const;

export const FOUNDER_MESSAGE = {
  quote:
    "We started Zeppy because every woman deserves to move through her city without fear. This isn't just a company — it's a promise of Safety and Comfort to our sisters, mothers, and daughters.",
  name: "Shushank Raj",
  title: "  Founder",
} as const;

export const COMMUNITY_PILLARS = [
  {
    title: "Economic empowerment",
    description:
      "Creating dignified earning opportunities for women captains across every city we serve.",
  },
  {
    title: "Safer streets together",
    description:
      "A community of riders and captains building trust, one shared journey at a time.",
  },
  {
    title: "A movement, not just rides",
    description:
      "Join a growing network of women redefining what mobility means in India.",
  },
] as const;

export const SOS_NOTIFICATIONS = [
  { text: "Emergency Alert Sent", icon: "AlertTriangle", delay: 0 },
  { text: "Location Shared", icon: "MapPin", delay: 0.8 },
  { text: "Support Team Active", icon: "Headphones", delay: 1.6 },
] as const;

export const STATS = [
  { value: "100%", label: "Women-first platform" },
  { value: "24/7", label: "Planned SOS support" },
  { value: "Soon", label: "Launching in India" },
  { value: "4", label: "Core safety pillars" },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "We’ve been waiting for a mobility platform that genuinely prioritizes women’s safety and comfort. Zeppy feels like the future of safer travel.",
    name: "Priya Sharma",
    role: "Student, Early Access Subscriber",
  },
  {
    quote:
      "Love the vision behind Zeppy Rides. A women-focused ride experience with safety features like SOS and live tracking is exactly what cities need.",
    name: "Ananya Singh",
    role: "Student, Early Access Subscriber",
  },
  {
    quote:
      "Excited to see a platform built around women’s everyday travel concerns. The concept already feels thoughtful, modern, and empowering.",
    name: "Meera Kumari",
    role: "Working Professional, Early Access Subscriber",
  },
] as const;
