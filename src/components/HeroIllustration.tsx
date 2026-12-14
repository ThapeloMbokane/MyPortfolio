import React from "react";

export function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[600px] mx-auto select-none">
      {/* Ambient purple/indigo radial glow behind illustration */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-full opacity-75 blur-3xl animate-pulse-glow"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, rgba(124, 58, 237, 0.32) 0%, rgba(99, 102, 241, 0.14) 42%, rgba(18, 18, 22, 0) 74%)",
        }}
      />

      <div
        className="relative z-10 overflow-hidden animate-float-slow"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 82% 82% at 50% 50%, #000 58%, rgba(0,0,0,0.65) 76%, transparent 98%)",
          maskImage:
            "radial-gradient(ellipse 82% 82% at 50% 50%, #000 58%, rgba(0,0,0,0.65) 76%, transparent 98%)",
        }}
      >
        <img
          src="/images/hero-workspace.jpg"
          alt="Isometric 3D dark-mode developer workspace illustration"
          width={1024}
          height={1024}
          className="w-full h-auto object-contain mix-blend-lighten"
        />
      </div>
    </div>
  );
}
