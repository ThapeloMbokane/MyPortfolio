"use client";

import React, { useState } from "react";
import { Menu, X, FileText } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./TechIcons";

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/[0.06] bg-[#121216]/80 backdrop-blur-xl no-print">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand Logo: < Thapelo Mbokane /> */}
        <a
          href="#home"
          className="group flex items-center gap-1.5 text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          <span className="font-mono text-[#8b5cf6]">&lt;</span>
          <span>{PROFILE.brandName}</span>
          <span className="font-mono text-[#8b5cf6]">/&gt;</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                  isActive ? "text-white" : "text-[#9ca3af] hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a78bfa]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: View Resume + GitHub + LinkedIn */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            suppressHydrationWarning
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:border-[#8b5cf6]/60 hover:bg-[#7c3aed]/15 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-[#a78bfa]" />
            <span>View Resume</span>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#1c1c24] text-[#d1d5db] transition-all duration-200 hover:border-[#8b5cf6]/60 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#1c1c24] text-[#d1d5db] transition-all duration-200 hover:border-[#8b5cf6]/60 hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          suppressHydrationWarning
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#18181f] text-white"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#15151a]/95 backdrop-blur-xl px-6 py-5 space-y-4">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#7c3aed]/15 text-white border border-[#8b5cf6]/30"
                      : "text-[#9ca3af] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 pt-2 border-t border-white/[0.06]">
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white"
            >
              <FileText className="h-4 w-4 text-[#a78bfa]" />
              View Resume
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1c1c24] text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1c1c24] text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
