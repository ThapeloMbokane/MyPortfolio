import React from "react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./TechIcons";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0f0f13] py-10 no-print">
      <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6 lg:px-10">
        <div className="flex items-center gap-2 text-sm text-[#9ca3af]">
          <span className="font-mono font-bold text-white">
            <span className="text-[#8b5cf6]">&lt;</span> {PROFILE.brandName}{" "}
            <span className="text-[#8b5cf6]">/&gt;</span>
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs text-[#9ca3af]">
          <span suppressHydrationWarning>© {new Date().getFullYear()} {PROFILE.fullName}</span>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-white transition-colors"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-white transition-colors"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
