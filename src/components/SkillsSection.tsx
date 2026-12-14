import React from "react";
import { Layers, Video } from "lucide-react";
import { CREATIVE_MEDIA_CATEGORY, SKILL_CATEGORIES } from "@/data/portfolio";
import { TechBadgeIcon } from "./TechIcons";

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-14 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#18181f] px-3.5 py-1 text-xs font-mono text-[#a78bfa]">
            <Layers className="h-3.5 w-3.5" />
            <span>02 / TECHNICAL ARSENAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Technical Stack &amp; Skills
          </h2>
          <p className="text-base text-[#9ca3af]">
            Full-stack engineering across modern TypeScript interfaces, enterprise Java &amp; Python backends,
            relational databases, and containerized Linux/cloud deployments.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#18181f] p-7 transition-all duration-300 hover:border-[#8b5cf6]/40"
            >
              {/* Subtle top-right gradient sheen */}
              <div
                className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${category.accent} blur-2xl opacity-60 transition-opacity group-hover:opacity-100`}
              />

              <div className="relative z-10 space-y-5">
                <div>
                  <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                  <p className="mt-1 text-sm text-[#9ca3af]">{category.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#1c1c24] px-3.5 py-3 transition-colors hover:border-[#8b5cf6]/35 hover:bg-[#22222c]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#121216] border border-white/[0.06]">
                          <TechBadgeIcon iconKey={skill.iconKey} className="h-4 w-4" />
                        </div>
                        <span className="truncate text-sm font-medium text-gray-100">
                          {skill.name}
                        </span>
                      </div>

                      <span className="shrink-0 rounded-md bg-[#7c3aed]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[#c4b5fd]">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Creative & Media Production Strip (keeps core software stack uncluttered) */}
        <div className="mt-6 group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#18181f] p-7 transition-all duration-300 hover:border-[#8b5cf6]/40">
          <div
            className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${CREATIVE_MEDIA_CATEGORY.accent} blur-2xl opacity-60 transition-opacity group-hover:opacity-100`}
          />

          <div className="relative z-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {CREATIVE_MEDIA_CATEGORY.title}
                </h3>
                <p className="mt-1 text-sm text-[#9ca3af]">
                  {CREATIVE_MEDIA_CATEGORY.subtitle}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8b5cf6]/35 bg-[#7c3aed]/15 px-3 py-1 font-mono text-xs text-[#c4b5fd]">
                <Video className="h-3.5 w-3.5" />
                <span>Media &amp; Production</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {CREATIVE_MEDIA_CATEGORY.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#1c1c24] px-3.5 py-3 transition-colors hover:border-[#8b5cf6]/35 hover:bg-[#22222c]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#121216] border border-white/[0.06]">
                      <TechBadgeIcon iconKey={skill.iconKey} className="h-4 w-4" />
                    </div>
                    <span className="truncate text-sm font-medium text-gray-100">
                      {skill.name}
                    </span>
                  </div>

                  <span className="shrink-0 rounded-md bg-[#7c3aed]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[#c4b5fd]">
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
