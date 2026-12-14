"use client";

import React, { useState } from "react";
import { Mail, Send, Copy, Check, MapPin, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./TechIcons";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to send message right now.");
        return;
      }

      setStatus("sent");
      setFeedback(data.message || "Message received! Thank you for reaching out.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error occurred. Feel free to email me directly.");
    }
  }

  return (
    <section id="contact" className="relative py-24 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-14 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#18181f] px-3.5 py-1 text-xs font-mono text-[#a78bfa]">
            <Mail className="h-3.5 w-3.5" />
            <span>05 / GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Let&apos;s Build Something Impactful
          </h2>
          <p className="text-base text-[#9ca3af]">
            Open to full-stack software engineering roles, backend/API architecture collaborations,
            and innovative web or mobile projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#18181f] p-6 space-y-5">
              <div>
                <h3 className="text-lg font-bold text-white">Direct Contact</h3>
                <p className="mt-1 text-sm text-[#9ca3af]">
                  Reach out directly via email or connect on GitHub and LinkedIn.
                </p>
              </div>

              {/* Email Copy Card */}
              <div className="rounded-xl border border-white/[0.07] bg-[#1c1c24] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#9ca3af]">EMAIL</span>
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#121216] px-2.5 py-1 text-xs text-[#d1d5db] hover:border-[#8b5cf6]/50 hover:text-white cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-1.5 block break-all text-sm font-semibold text-white hover:text-[#a78bfa]"
                >
                  {PROFILE.email}
                </a>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#1c1c24] p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7c3aed]/15 text-[#a78bfa]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#9ca3af]">LOCATION</p>
                  <p className="text-sm font-semibold text-white">{PROFILE.location}</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#1c1c24] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#8b5cf6]/50"
                >
                  <span className="inline-flex items-center gap-2">
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#9ca3af]" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#1c1c24] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#8b5cf6]/50"
                >
                  <span className="inline-flex items-center gap-2">
                    <LinkedInIcon className="h-4 w-4 text-[#60a5fa]" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#9ca3af]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/[0.08] bg-[#18181f] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-medium text-[#d1d5db]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    suppressHydrationWarning
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Mokoena"
                    className="w-full rounded-xl border border-white/10 bg-[#121216] px-4 py-3 text-sm text-white placeholder-[#6b7280] outline-none transition-colors focus:border-[#8b5cf6]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-medium text-[#d1d5db]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    suppressHydrationWarning
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#121216] px-4 py-3 text-sm text-white placeholder-[#6b7280] outline-none transition-colors focus:border-[#8b5cf6]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="text-xs font-medium text-[#d1d5db]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  suppressHydrationWarning
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Software Developer Opportunity / Project Collaboration"
                  className="w-full rounded-xl border border-white/10 bg-[#121216] px-4 py-3 text-sm text-white placeholder-[#6b7280] outline-none transition-colors focus:border-[#8b5cf6]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-medium text-[#d1d5db]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  suppressHydrationWarning
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project scope, or collaboration idea..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#121216] px-4 py-3 text-sm text-white placeholder-[#6b7280] outline-none transition-colors focus:border-[#8b5cf6]"
                />
              </div>

              {feedback && (
                <div
                  className={`rounded-xl border px-4 py-3 text-sm ${
                    status === "sent"
                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                      : "border-rose-500/35 bg-rose-500/10 text-rose-300"
                  }`}
                >
                  {feedback}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  suppressHydrationWarning
                  className="inline-flex items-center gap-2 rounded-xl bg-[#7c3aed] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(124,58,237,0.35)] transition-all hover:bg-[#8b5cf6] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
                </button>

                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    subject || "Portfolio Inquiry"
                  )}&body=${encodeURIComponent(message)}`}
                  className="text-xs font-medium text-[#9ca3af] hover:text-white underline underline-offset-4"
                >
                  Or open in your email client
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
