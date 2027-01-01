import React from "react";

/** Bravik AI mark: a solid "B" with an AI spark. */
export function BrandMark({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id="bravik-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f46e5" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#bravik-mark)" />
      <path
        fill="#ffffff"
        fillRule="evenodd"
        d="M11 9h11.5a6 6 0 0 1 3.9 10.6A6.4 6.4 0 0 1 23 31H11V9Zm5 4.5v4.3h6a2.15 2.15 0 0 0 0-4.3h-6Zm0 8.7v4.3h6.6a2.15 2.15 0 0 0 0-4.3H16Z"
      />
      <path fill="#fbbf24" d="M32 4l1.3 3.2L36.5 8.5l-3.2 1.3L32 13l-1.3-3.2-3.2-1.3 3.2-1.3L32 4Z" />
    </svg>
  );
}
