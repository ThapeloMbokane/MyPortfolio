import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thapelo Mbokane | Full-Stack & Software Developer",
  description:
    "Developer portfolio of Thapelo Mbokane — building scalable web, backend, and mobile applications with React, Next.js, TypeScript, Java/Spring Boot, Python/Flask, PostgreSQL, and Docker.",
  keywords: [
    "Thapelo Mbokane",
    "Full-Stack Developer",
    "Software Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Spring Boot",
    "South Africa",
    "Portfolio",
  ],
  openGraph: {
    title: "Thapelo Mbokane | Full-Stack & Software Developer",
    description:
      "Building high-performance web, backend, and mobile applications with React, Next.js, TypeScript, Spring Boot, and cloud-native infrastructure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#121216] text-white selection:bg-[#7c3aed]/40 selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
