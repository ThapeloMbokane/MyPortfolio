import React from "react";
import { Briefcase, GraduationCap, Award, Calendar, MapPin, HeartHandshake } from "lucide-react";
import { EDUCATION_CREDENTIALS, VOLUNTEER_EXPERIENCE, WORK_EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-14 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#18181f] px-3.5 py-1 text-xs font-mono text-[#a78bfa]">
            <Briefcase className="h-3.5 w-3.5" />
            <span>04 / JOURNEY &amp; CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Experience &amp; Education
          </h2>
          <p className="text-base text-[#9ca3af]">
            3+ years of software engineering delivery across consulting, web platforms, mobile builds,
            and formal Computer Science training.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Work Experience Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-[#d1d5db]">
              <Briefcase className="h-4 w-4 text-[#8b5cf6]" />
              <span>Work Experience</span>
            </div>

            <div className="relative space-y-6 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#7c3aed] before:via-[#7c3aed]/40 before:to-transparent">
              {WORK_EXPERIENCE.map((item) => (
                <div key={`${item.company}-${item.role}`} className="relative pl-9">
                  {/* Timeline Dot */}
                  <span className="absolute left-0 top-6 h-6 w-6 rounded-full border-2 border-[#8b5cf6] bg-[#121216] flex items-center justify-center shadow-[0_0_12px_rgba(139,92,246,0.5)]">
                    <span className="h-2 w-2 rounded-full bg-[#a78bfa]" />
                  </span>

                  <div className="rounded-2xl border border-white/[0.08] bg-[#18181f] p-6 transition-colors hover:border-[#8b5cf6]/40">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-white">{item.role}</h3>
                        <p className="text-sm font-medium text-[#a78bfa]">{item.company}</p>
                      </div>
                      <span className="rounded-lg border border-[#8b5cf6]/30 bg-[#7c3aed]/15 px-3 py-1 font-mono text-xs text-[#c4b5fd]">
                        {item.period}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#9ca3af]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#d1d5db]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8b5cf6]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.06] bg-[#1c1c24] px-2.5 py-0.5 font-mono text-[11px] text-[#d1d5db]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Volunteering & Community Service */}
            <div className="pt-4 space-y-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-[#d1d5db]">
                <HeartHandshake className="h-4 w-4 text-[#8b5cf6]" />
                <span>Volunteering &amp; Community Service</span>
              </div>

              <div className="space-y-4">
                {VOLUNTEER_EXPERIENCE.map((vol) => (
                  <div
                    key={`${vol.company}-${vol.role}`}
                    className="rounded-2xl border border-white/[0.08] bg-[#18181f] p-6 transition-colors hover:border-[#8b5cf6]/40"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-white">{vol.role}</h3>
                          <span className="rounded-full border border-[#8b5cf6]/40 bg-[#7c3aed]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#c4b5fd]">
                            Volunteer
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[#a78bfa]">{vol.company}</p>
                      </div>
                      <span className="rounded-lg border border-[#8b5cf6]/30 bg-[#7c3aed]/15 px-3 py-1 font-mono text-xs text-[#c4b5fd]">
                        {vol.period}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#9ca3af]">
                      <span className="inline-flex items-center gap-1.5">
                        <HeartHandshake className="h-3.5 w-3.5 text-[#8b5cf6]" />
                        {vol.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {vol.location}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {vol.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#d1d5db]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8b5cf6]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                      {vol.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.06] bg-[#1c1c24] px-2.5 py-0.5 font-mono text-[11px] text-[#d1d5db]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education & Certifications Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-[#d1d5db]">
              <GraduationCap className="h-4 w-4 text-[#8b5cf6]" />
              <span>Education &amp; Certifications</span>
            </div>

            <div className="space-y-4">
              {EDUCATION_CREDENTIALS.map((edu) => (
                <div
                  key={edu.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#18181f] p-6 transition-colors hover:border-[#8b5cf6]/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7c3aed]/15 border border-[#8b5cf6]/30 text-[#a78bfa]">
                      {edu.badge.includes("Cert") ? (
                        <Award className="h-5 w-5" />
                      ) : (
                        <GraduationCap className="h-5 w-5" />
                      )}
                    </div>
                    <span className="rounded-md border border-white/10 bg-[#1c1c24] px-2.5 py-1 font-mono text-[11px] text-[#c4b5fd]">
                      {edu.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-white">{edu.title}</h3>
                  <p className="text-sm font-medium text-[#a78bfa]">{edu.institution}</p>
                  <p className="mt-1 font-mono text-xs text-[#9ca3af]">{edu.period}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#9ca3af]">{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
