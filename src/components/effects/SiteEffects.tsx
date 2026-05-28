"use client";

import dynamic from "next/dynamic";

const CursorGlow = dynamic(
  () => import("./CursorGlow").then((m) => m.CursorGlow),
  { ssr: false }
);
const GlobalParticles = dynamic(
  () => import("./GlobalParticles").then((m) => m.GlobalParticles),
  { ssr: false }
);
const AmbientGradients = dynamic(
  () => import("./AmbientGradients").then((m) => m.AmbientGradients),
  { ssr: false }
);

export function SiteEffects() {
  return (
    <>
      <AmbientGradients />
      <GlobalParticles count={20} />
      <CursorGlow />
    </>
  );
}
