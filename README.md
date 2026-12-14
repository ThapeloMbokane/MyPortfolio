# Thapelo Mbokane — Developer Portfolio

A dark-mode developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**, showcasing full-stack, backend, mobile, and hackathon engineering work.

## Repository Audit & Migration Summary

- **Legacy static portfolio preserved:** The original HTML/CSS/Bootstrap files (`index.html`, `main1.css`, `backgrnd.jpg`, `Portfolio/`) were archived cleanly under [`legacy/`](legacy/) so git history and earlier links (`Pre-academicManagementSystem`, `Java-BankTransactSystem`, email, LinkedIn, GitHub) remain preserved while the root now runs a modern Next.js App Router application.
- **Completed sections:**
  - `Home` (`#home`): Two-column hero with `< Thapelo Mbokane />` branding, role subtitle, core tech icon chips, primary/secondary CTAs, social links, and a custom isometric 3D dark-mode SVG workspace illustration.
  - `Skills` (`#skills`): Bento-grid breakdown across Frontend & Mobile, Backend & APIs, Databases & ORM, and DevOps, Cloud & Tools.
  - `Projects` (`#projects`): Filterable dark-mode cards (`All`, `Full-Stack`, `Backend & APIs`, `Hackathons & Mobile`) with architecture detail modals plus a dedicated Hackathons & Community Builds strip.
  - `Experience` (`#experience`): Career timeline (Idol Consulting Firm, TechnoChange Solutions Pty Ltd) paired with TUT Diploma in Computer Science, Amazon Junior Software Developer Professional Certificate, and Senior Certificate.
  - `Contact` (`#contact`) + `View Resume` modal: Interactive contact form backed by `/api/contact`, copy-to-clipboard email, and a printable/downloadable Resume Modal.

## Folder Structure

```text
├── legacy/                     # Archived original HTML/CSS portfolio files
├── public/
│   └── resume/                 # Drop Thapelo-Mbokane-Resume.pdf here
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ContactSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroIllustration.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── PortfolioClient.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── SectionTracker.tsx
│   │   ├── SkillsSection.tsx
│   │   └── TechIcons.tsx
│   └── data/
│       └── portfolio.ts        # Single source of truth for resume, projects & links
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Plugging In Your Latest Resume PDF & Live URLs

1. **Resume PDF:** Copy your latest CV PDF to `public/resume/Thapelo-Mbokane-Resume.pdf` (or set `NEXT_PUBLIC_RESUME_PDF_PATH` in `.env.local`). The **Print / Save PDF** button in the Resume Modal also works immediately out-of-the-box.
2. **Resume Text, Dates & Live Project Links:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update `PROFILE`, `PROJECTS` (`githubUrl`, `liveUrl`), `WORK_EXPERIENCE`, `EDUCATION_CREDENTIALS`, or `HACKATHONS`.
3. **Live Contact Email Delivery (Optional):** Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` + `CONTACT_TO_EMAIL=mbokanethapelo011@gmail.com`.
