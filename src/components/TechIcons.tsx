import React from "react";

interface IconProps {
  className?: string;
}

export function GitHubIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function TechBadgeIcon({ iconKey, className = "w-5 h-5" }: { iconKey: string; className?: string }) {
  switch (iconKey) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.35" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.35" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.35" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FFFFFF" />
          <path d="M8.5 16V8.2l8.6 10.6" stroke="#121216" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.2v4.6" stroke="#121216" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#3178C6" />
          <path d="M6.8 11.4h4.8M9.2 11.4v6.8" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
          <path
            d="M17.5 12.6c-.4-.7-1.1-1.1-2-1.1-1.1 0-1.9.6-1.9 1.5 0 .9.7 1.3 1.9 1.6 1.3.3 2.2.8 2.2 2 0 1.2-1 2-2.4 2-1.2 0-2.1-.5-2.6-1.4"
            stroke="#FFFFFF"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );
    case "springboot":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5l8.2 4.7v9.5L12 21.5l-8.2-4.8V7.2L12 2.5z"
            fill="#6DB33F"
            fillOpacity="0.2"
            stroke="#6DB33F"
            strokeWidth="1.5"
          />
          <path d="M12 7.2v4.4M8.8 9.4a4.5 4.5 0 106.4 0" stroke="#6DB33F" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.6l8 4.6v9.6l-8 4.6-8-4.6V7.2l8-4.6z"
            fill="#5FA04E"
            fillOpacity="0.2"
            stroke="#68A063"
            strokeWidth="1.5"
          />
          <path d="M9.5 14.5v-5l5 5v-5" stroke="#83CD29" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 10.5c1-2.7 2.8-4 5.3-4 3.5 0 4 2.6 5.8 3 1.2.3 2.2-.2 3-.1-1 2.7-2.7 4-5.2 4-3.5 0-4-2.6-5.8-3-1.2-.3-2.2.2-3.1.1zM3 15.5c1-2.7 2.8-4 5.3-4 3.5 0 4 2.6 5.8 3 1.2.3 2.2-.2 3-.1-1 2.7-2.7 4-5.2 4-3.5 0-4-2.6-5.8-3-1.2-.3-2.2.2-3.1.1z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "prisma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12.2 3.2L4.8 16.4c-.3.6.1 1.3.7 1.5l7.4 2.4c.5.2 1.1-.1 1.3-.6l4.7-11.2c.2-.5 0-1-.4-1.3l-5.3-4.1c-.4-.3-.8-.2-1 .1z"
            stroke="#A78BFA"
            strokeWidth="1.6"
            fill="#A78BFA"
            fillOpacity="0.16"
          />
          <path d="M12.4 4.2l1.6 15.1" stroke="#A78BFA" strokeWidth="1.3" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 4.5c-4.2 0-7.2 2.8-7.2 6.8 0 3.2 2 5.9 4.8 6.5v2.7h4.8v-2.7c2.8-.6 4.8-3.3 4.8-6.5 0-4-3-6.8-7.2-6.8z"
            stroke="#60A5FA"
            strokeWidth="1.5"
            fill="#336791"
            fillOpacity="0.35"
          />
          <circle cx="9.6" cy="10.4" r="1" fill="#93C5FD" />
          <circle cx="14.4" cy="10.4" r="1" fill="#93C5FD" />
          <path d="M12 13v5.5" stroke="#93C5FD" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="10" width="2.6" height="2.3" rx="0.4" fill="#2496ED" />
          <rect x="8.3" y="10" width="2.6" height="2.3" rx="0.4" fill="#2496ED" />
          <rect x="11.6" y="10" width="2.6" height="2.3" rx="0.4" fill="#2496ED" />
          <rect x="8.3" y="7" width="2.6" height="2.3" rx="0.4" fill="#2496ED" />
          <rect x="11.6" y="7" width="2.6" height="2.3" rx="0.4" fill="#2496ED" />
          <path
            d="M3.2 13.4h14.4c1.7 0 2.9-.8 3.4-2-.8-.5-1.9-.6-2.8-.2-.2-1.1-.9-1.9-1.8-2.3-.5 1-.3 2.2.3 3H3.2c-.1 3.7 2.5 6.4 7 6.4 4.7 0 8.5-2.3 9.7-5.5"
            stroke="#38BDF8"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "vue":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3 5l9 15 9-15h-3.6L12 13.8 6.6 5H3z" fill="#41B883" />
          <path d="M6.6 5L12 13.8 17.4 5h-3.2L12 8.8 9.8 5H6.6z" fill="#35495E" />
        </svg>
      );
    case "flutter":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M13.6 3L4.5 12.1l2.8 2.8L19.2 3h-5.6z" fill="#54C5F8" />
          <path d="M13.6 11.4L8.8 16.2l2.8 2.8 7.6-7.6h-5.6z" fill="#29B6F6" />
          <path d="M11.6 19l2 2h5.6l-4.8-4.8-2.8 2.8z" fill="#0277BD" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5c-3.1 0-3 1.4-3 2.8v2h5.8v.8H7.2c-2 0-3.5 1.3-3.5 3.6s1.2 3.7 3.2 3.7h1.6v-2c0-1.7 1.4-3 3.2-3h4.5c1.5 0 2.7-1.2 2.7-2.7V6.3c0-1.6-1.4-2.8-3.9-2.8H12z" fill="#3776AB" />
          <path d="M12 20.5c3.1 0 3-1.4 3-2.8v-2H9.2v-.8h7.6c2 0 3.5-1.3 3.5-3.6s-1.2-3.7-3.2-3.7h-1.6v2c0 1.7-1.4 3-3.2 3H7.8c-1.5 0-2.7 1.2-2.7 2.7v2.4c0 1.6 1.4 2.8 3.9 2.8H12z" fill="#FFD43B" />
        </svg>
      );
    case "csharp":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.6l8 4.6v9.6l-8 4.6-8-4.6V7.2l8-4.6z" fill="#9B4F96" fillOpacity="0.28" stroke="#C084FC" strokeWidth="1.5" />
          <path d="M12.2 9.2a3.3 3.3 0 100 5.6M14.8 10.6v2.8M16.8 10.6v2.8M14 11.4h3.6M14 12.7h3.6" stroke="#F3E8FF" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6.2 17.6L8.3 4.5c.1-.6.9-.7 1.2-.2l2.6 4.9 3.6-3.3c.5-.4 1.2-.2 1.3.4l1.5 11.3-6.2 3.5-6.1-3.5z" fill="#FFCA28" fillOpacity="0.85" />
        </svg>
      );
    case "payments":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" stroke="#A78BFA" strokeWidth="1.6" />
          <path d="M3 10h18M7 14.5h4" stroke="#A78BFA" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M5 6.5v11c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-11" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" stroke="#F59E0B" strokeWidth="1.3" />
        </svg>
      );
    case "flyway":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 16l6-8 4 4 6-7" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 5h4v4" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "linux":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="#9CA3AF" strokeWidth="1.5" />
          <path d="M7.5 9.5l3 2.5-3 2.5M12.5 14.5h4" stroke="#A78BFA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4.5L20.5 19H3.5L12 4.5z" fill="#FFFFFF" />
        </svg>
      );
    case "render":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="#6EE7B7" strokeWidth="1.7" />
          <path d="M9.5 15V9h3.4a2.2 2.2 0 010 4.4H9.5" stroke="#6EE7B7" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "github":
      return <GitHubIcon className={`${className} text-gray-200`} />;
    case "videography":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="6.5" width="13" height="11" rx="2.2" stroke="#A78BFA" strokeWidth="1.6" />
          <path d="M16 10.2l4.8-2.7v9L16 13.8v-3.6z" fill="#8B5CF6" fillOpacity="0.25" stroke="#A78BFA" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="7.2" cy="10.2" r="1.1" fill="#C4B5FD" />
        </svg>
      );
    case "camera":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 8.5A2.5 2.5 0 016.5 6h2l1.4-1.8h4.2L15.5 6h2A2.5 2.5 0 0120 8.5v9a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 17.5v-9z" stroke="#A78BFA" strokeWidth="1.5" />
          <circle cx="12" cy="13" r="3.4" stroke="#C4B5FD" strokeWidth="1.5" />
        </svg>
      );
    case "editing":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="14" rx="2" stroke="#A78BFA" strokeWidth="1.5" />
          <path d="M3.5 9.5h17M8 5v4.5M14 5v4.5M8.5 14.5h7" stroke="#C4B5FD" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="14.5" r="1.4" fill="#8B5CF6" />
        </svg>
      );
    case "production":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="#A78BFA" strokeWidth="1.5" />
          <path d="M10 9l5.5 3-5.5 3V9z" fill="#A78BFA" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="5" width="16" height="14" rx="2" stroke="#A78BFA" strokeWidth="1.6" />
          <path d="M8 9.5l2.5 2.5L8 14.5M12.5 14.5h3.5" stroke="#A78BFA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
