import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coming Soon | Zeppy Rides",
  description:
    "Zeppy Rides is preparing a safer ride experience for women across India. Get notified when we launch.",
};

export default function ComingSoonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
