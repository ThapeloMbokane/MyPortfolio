"use client";

import React from "react";
import { X, Printer, Download, Mail, MapPin, Award, Briefcase, GraduationCap, HeartHandshake } from "lucide-react";
import {
  CREATIVE_MEDIA_CATEGORY,
  EDUCATION_CREDENTIALS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  VOLUNTEER_EXPERIENCE,
  WORK_EXPERIENCE,
} from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Thapelo Mbokane Resume"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#15151a] shadow-2xl print-resume"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#18181f] px-6 py-4 no-print">
          <div>
            <h2 className="text-base font-bold text-white">Curriculum Vitae — {PROFILE.fullName}</h2>
            <p className="text-xs text-[#9ca3af]">
              Structured resume view • Print / Save PDF or download static PDF
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#7c3aed] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#8b5cf6] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <a
              href={PROFILE.resumePdfPath}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#1c1c24] px-3.5 py-2 text-xs font-medium text-white hover:border-[#8b5cf6]/50"
            >
              <Download className="h-3.5 w-3.5 text-[#a78bfa]" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              suppressHydrationWarning
              onClick={onClose}
              aria-label="Close resume modal"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#1c1c24] text-[#9ca3af] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8 text-sm">
          {/* Resume Header */}
          <div className="border-b border-white/10 pb-6">
            <h1 className="text-3xl font-extrabold text-white">{PROFILE.fullName}</h1>
            <p className="mt-1 text-base font-medium text-[#a78bfa]">{PROFILE.headlineShort}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#d1d5db]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#8b5cf6]" />
                {PROFILE.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#8b5cf6]" />
                {PROFILE.location}
              </span>
              <span>GitHub: github.com/ThapeloMbokane</span>
              <span>LinkedIn: linkedin.com/in/thapelo-mbokane-6751b9229</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#d1d5db]">{PROFILE.bio}</p>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#a78bfa]">
              <Briefcase className="h-3.5 w-3.5" />
              Experience
            </h3>
            <div className="space-y-4">
              {WORK_EXPERIENCE.map((exp) => (
                <div key={`${exp.company}-${exp.role}`} className="rounded-xl border border-white/[0.07] bg-[#18181f] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-white">{exp.role}</h4>
                      <p className="text-xs text-[#a78bfa]">{exp.company} • {exp.location}</p>
                    </div>
                    <span className="font-mono text-xs text-[#9ca3af]">{exp.period}</span>
                  </div>
                  <ul className="mt-2.5 list-disc pl-5 space-y-1 text-xs leading-relaxed text-[#d1d5db]">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteering */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#a78bfa]">
              <HeartHandshake className="h-3.5 w-3.5" />
              Volunteering
            </h3>
            <div className="space-y-3">
              {VOLUNTEER_EXPERIENCE.map((vol) => (
                <div key={`${vol.company}-${vol.role}`} className="rounded-xl border border-white/[0.07] bg-[#18181f] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-white">{vol.role}</h4>
                      <p className="text-xs text-[#a78bfa]">{vol.company} • {vol.type}</p>
                    </div>
                    <span className="font-mono text-xs text-[#9ca3af]">{vol.period}</span>
                  </div>
                  <ul className="mt-2.5 list-disc pl-5 space-y-1 text-xs leading-relaxed text-[#d1d5db]">
                    {vol.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#a78bfa]">
              <GraduationCap className="h-3.5 w-3.5" />
              Education &amp; Credentials
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EDUCATION_CREDENTIALS.map((edu) => (
                <div key={edu.title} className="rounded-xl border border-white/[0.07] bg-[#18181f] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-white text-xs sm:text-sm">{edu.title}</h4>
                    <Award className="h-3.5 w-3.5 shrink-0 text-[#8b5cf6]" />
                  </div>
                  <p className="text-xs text-[#a78bfa] mt-0.5">{edu.institution}</p>
                  <p className="font-mono text-[11px] text-[#9ca3af] mt-1">{edu.period}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects Summary */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#a78bfa]">
              Selected Engineering Projects &amp; Awards
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROJECTS.filter((p) => p.featured).map((p) => (
                <div key={p.id} className="rounded-xl border border-white/[0.07] bg-[#18181f] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-white text-xs">{p.title}</h4>
                    {p.badge && (
                      <span className="font-mono text-[10px] text-[#c4b5fd]">{p.badge}</span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#9ca3af]">{p.summary}</p>
                  <p className="mt-1.5 font-mono text-[10px] text-[#a78bfa]">
                    {p.techStack.join(" • ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Stack */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#a78bfa]">
              Technical Stack
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[...SKILL_CATEGORIES, CREATIVE_MEDIA_CATEGORY].map((cat) => (
                <div key={cat.id} className="rounded-xl border border-white/[0.07] bg-[#18181f] p-3.5">
                  <h4 className="text-xs font-semibold text-white">{cat.title}</h4>
                  <p className="mt-1 text-xs text-[#9ca3af]">
                    {cat.skills.map((s) => s.name).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
