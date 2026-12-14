"use client";

import React from "react";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { HERO_TECH_BADGES, PROFILE } from "@/data/portfolio";
import { HeroIllustration } from "./HeroIllustration";
import { GitHubIcon, LinkedInIcon, TechBadgeIcon } from "./TechIcons";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle ambient background glows matching IMG_1425.jpg */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full opacity-25 blur-[130px]"
        style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute bottom-10 right-10 h-[380px] w-[380px] rounded-full opacity-20 blur-[140px]"
        style={{ background: "radial-gradient(circle, #4f46e5 0%, transparent 70%)" }}
      />

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-7">
            {/* Greeting Pill Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#1c1c24]/90 px-4 py-1.5 text-sm text-[#d1d5db] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#8b5cf6] shadow-[0_0_8px_#8b5cf6]" />
              <span>{PROFILE.greeting}</span>
            </div>

            {/* Name & Role */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                {PROFILE.fullName}
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-[#d1d5db]">
                {PROFILE.role}
              </p>
            </div>

            {/* Concise Bio */}
            <p className="max-w-xl text-base leading-relaxed text-[#9ca3af]">
              {PROFILE.bio}
            </p>

            {/* Tech Stack Badge Row */}
            <div className="flex flex-wrap items-center gap-2.5" aria-label="Core technical stack">
              {HERO_TECH_BADGES.map((badge) => (
                <div
                  key={badge.name}
                  title={badge.name}
                  className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-[#1c1c24] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8b5cf6]/50 hover:bg-[#23232e]"
                >
                  <TechBadgeIcon iconKey={badge.iconKey} className="h-5 w-5" />
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#18181f] px-2 py-0.5 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                    {badge.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#7c3aed] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(124,58,237,0.35)] transition-all duration-200 hover:bg-[#8b5cf6] hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#18181f] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#8b5cf6]/60 hover:bg-white/[0.06]"
              >
                Contact Me
              </a>
            </div>

            {/* Social Icon Row */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#18181f] text-[#9ca3af] transition-all duration-200 hover:border-[#8b5cf6]/50 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#18181f] text-[#9ca3af] transition-all duration-200 hover:border-[#8b5cf6]/50 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                title="Email Thapelo"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#18181f] text-[#9ca3af] transition-all duration-200 hover:border-[#8b5cf6]/50 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#60a5fa]" />
              </a>

              <button
                type="button"
                suppressHydrationWarning
                onClick={onOpenResume}
                title="View / Download Resume"
                aria-label="View or Download Resume"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#18181f] text-[#9ca3af] transition-all duration-200 hover:border-[#8b5cf6]/50 hover:text-white cursor-pointer"
              >
                <FileText className="h-4 w-4 text-[#d1d5db]" />
              </button>
            </div>
          </div>

          {/* Right Column: Isometric 3D Developer Workspace */}
          <div className="lg:col-span-6">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
