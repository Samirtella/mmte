// components/icons/PartnersIcon.tsx
import * as React from "react";

export function PartnersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
    //   strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      width="20"
      height="20"
      {...props}
    >
      {/* Personne centrale */}
      <circle cx="12" cy="8" r="3" />
      <path d="M12 11c-4 0-5 2-5 4v1h10v-1c0-2-1-4-5-4z" />

      {/* Personne gauche */}
      <circle cx="6" cy="9" r="2" />
      <path d="M6 11c-1.5 0-2 1-2 2v0.5h4V13c0-1-0.5-2-2-2z" />

      {/* Personne droite */}
      <circle cx="18" cy="9" r="2" />
      <path d="M18 11c-1.5 0-2 1-2 2v0.5h4V13c0-1-0.5-2-2-2z" />
    </svg>
  );
}
