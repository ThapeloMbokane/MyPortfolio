"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { SectionTracker } from "./SectionTracker";
import { HeroSection } from "./HeroSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./ProjectsSection";
import { ExperienceSection } from "./ExperienceSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { ResumeModal } from "./ResumeModal";

const SECTION_IDS = ["home", "skills", "projects", "experience", "contact"];

export function PortfolioClient() {
  const [activeSection, setActiveSection] = useState("home");
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: "-35% 0px -50% 0px",
      threshold: 0.05,
    });

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    observers.push(observer);

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#121216] text-white">
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
      />
      <SectionTracker activeSection={activeSection} />

      <main>
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
