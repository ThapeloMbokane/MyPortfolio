"use client";

import React from "react";
import { ChevronDown } from "lucide-react";

interface SectionTrackerProps {
  activeSection: string;
}

const SECTIONS = [
  { id: "home", num: "01", label: "Home" },
  { id: "skills", num: "02", label: "Skills" },
  { id: "projects", num: "03", label: "Projects" },
  { id: "experience", num: "04", label: "Experience" },
  { id: "contact", num: "05", label: "Contact" },
];

export function SectionTracker({ activeSection }: SectionTrackerProps) {
  const activeIdx = Math.max(
    0,
    SECTIONS.findIndex((s) => s.id === activeSection)
  );
  const nextSection = SECTIONS[Math.min(activeIdx + 1, SECTIONS.length - 1)];

  return (
    <aside
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-8 no-print"
      aria-label="Section progress tracker"
    >
      <div className="flex flex-col items-end gap-5">
        {SECTIONS.map((sec) => {
          const isActive = sec.id === activeSection;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              title={sec.label}
              className="group flex items-center gap-3 py-0.5"
            >
              <span
                className={`font-mono text-xs transition-all duration-200 ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-[#6b7280] group-hover:text-gray-300"
                }`}
              >
                {sec.num}
              </span>
              <span
                className={`block w-[2px] rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-7 bg-gradient-to-b from-[#a78bfa] to-[#7c3aed] shadow-[0_0_12px_rgba(139,92,246,0.9)]"
                    : "h-4 bg-white/10 group-hover:bg-white/30"
                }`}
              />
            </a>
          );
        })}
      </div>

      {/* Bottom-right style Scroll Down indicator */}
      <a
        href={`#${nextSection.id}`}
        className="mt-16 flex flex-col items-center gap-2 text-[#9ca3af] hover:text-white transition-colors"
      >
        <span className="writing-vertical rotate-180 font-mono text-[11px] tracking-widest uppercase">
          Scroll Down
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-[#8b5cf6] animate-bounce" />
      </a>
    </aside>
  );
}
