"use client";

import React, { useState } from "react";
import {
  Code2,
  ExternalLink,
  Trophy,
  CheckCircle2,
  Sparkles,
  FolderGit2,
  X,
} from "lucide-react";
import {
  HACKATHONS,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from "@/data/portfolio";
import { GitHubIcon } from "./TechIcons";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Backend & APIs",
  "Hackathons & Mobile",
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-24 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header + Filter Tabs */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#18181f] px-3.5 py-1 text-xs font-mono text-[#a78bfa]">
              <Code2 className="h-3.5 w-3.5" />
              <span>03 / FEATURED WORK &amp; BUILDS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Featured Projects &amp; Hackathons
            </h2>
            <p className="text-base text-[#9ca3af]">
              Production systems, municipal portals, FinTech backends, and award-winning hackathon builds.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#7c3aed] text-white shadow-[0_6px_20px_rgba(124,58,237,0.35)]"
                      : "border border-white/[0.08] bg-[#18181f] text-[#9ca3af] hover:border-[#8b5cf6]/40 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#18181f] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8b5cf6]/45 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
            >
              <div>
                {/* Top Meta Row */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#8b5cf6]/30 bg-[#7c3aed]/15 px-2.5 py-1 font-mono text-[11px] font-medium text-[#c4b5fd]">
                    {project.badge || project.category}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#1c1c24] text-[#9ca3af] transition-colors hover:border-[#8b5cf6]/50 hover:text-white"
                      >
                        <GitHubIcon className="h-4 w-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Link`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#1c1c24] text-[#9ca3af] transition-colors hover:border-[#8b5cf6]/50 hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-bold text-white group-hover:text-[#c4b5fd] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#a78bfa]">
                  {project.subtitle}
                </p>

                {/* Summary */}
                <p className="mt-3 text-sm leading-relaxed text-[#9ca3af]">
                  {project.summary}
                </p>

                {/* Key Highlights */}
                <ul className="mt-4 space-y-2">
                  {project.features.slice(0, 2).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#d1d5db]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8b5cf6]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Tech Pills + Details Trigger */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.06] bg-[#1c1c24] px-2 py-0.5 font-mono text-[11px] text-[#d1d5db]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="rounded-md border border-white/[0.06] bg-[#1c1c24] px-2 py-0.5 font-mono text-[11px] text-[#9ca3af]">
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a78bfa] hover:text-white transition-colors cursor-pointer"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>View Architecture &amp; Details →</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Hackathons & Community Builds Strip */}
        <div className="mt-16 rounded-2xl border border-white/[0.08] bg-[#15151a] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7c3aed]/20 border border-[#8b5cf6]/35 text-[#a78bfa]">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  Hackathons &amp; Community Builds
                </h3>
                <p className="text-sm text-[#9ca3af]">
                  Rapid prototyping, civic innovation, and competitive engineering across South Africa
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-[#8b5cf6]/40 bg-[#7c3aed]/15 px-3 py-1 text-xs font-medium text-[#c4b5fd]">
              <Sparkles className="h-3.5 w-3.5" />
              7+ National &amp; Global Hackathons
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HACKATHONS.map((hack) => (
              <div
                key={hack.name}
                className={`rounded-xl border p-4 transition-colors ${
                  hack.award
                    ? "border-[#8b5cf6]/50 bg-gradient-to-br from-[#7c3aed]/15 to-[#18181f]"
                    : "border-white/[0.07] bg-[#18181f] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] text-[#a78bfa]">{hack.year}</span>
                  {hack.award && (
                    <span className="rounded bg-[#7c3aed] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                      Winner
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-semibold text-white leading-snug">
                  {hack.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9ca3af]">
                  {hack.highlight}
                </p>
                {hack.award && (
                  <p className="mt-2 text-[11px] font-medium text-[#c4b5fd]">
                    🏆 {hack.award}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-[#18181f] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#1c1c24] text-[#9ca3af] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex rounded-md border border-[#8b5cf6]/35 bg-[#7c3aed]/15 px-2.5 py-1 font-mono text-xs text-[#c4b5fd]">
              {activeProject.badge || activeProject.category}
            </span>

            <h3 className="mt-3 text-2xl font-bold text-white">
              {activeProject.title}
            </h3>
            <p className="text-sm font-medium text-[#a78bfa]">
              {activeProject.subtitle}
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#9ca3af]">
                  Problem &amp; Solution
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#d1d5db]">
                  {activeProject.problemSolution}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#9ca3af]">
                  Key Features &amp; Engineering Highlights
                </h4>
                <ul className="mt-2 space-y-2">
                  {activeProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#e5e7eb]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8b5cf6]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#9ca3af]">
                  Technology Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#1c1c24] px-3 py-1 font-mono text-xs text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {activeProject.demoNote && (
                <p className="rounded-xl border border-white/[0.07] bg-[#121216] px-4 py-2.5 text-xs text-[#9ca3af]">
                  {activeProject.demoNote}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#7c3aed] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#8b5cf6]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>View on GitHub</span>
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#1c1c24] px-4 py-2.5 text-sm font-semibold text-white hover:border-[#8b5cf6]/50"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live / Repository Link</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
