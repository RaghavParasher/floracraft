"use client";

import React from "react";
import type { PlantId } from "@/lib/botany/types";

interface PlantIllustrationProps {
  id: PlantId;
  className?: string;
}

export function PlantIllustration({
  id,
  className = "h-10 w-10"
}: PlantIllustrationProps) {
  switch (id) {
    case "tomato":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 38V14" stroke="#4d7c4f" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M24 22c-5-4-10-2-11 2 4 2 8 1 11-2Z" fill="#5b8e55" />
          <path d="M24 18c5-4 10-2 11 2-4 2-8 1-11-2Z" fill="#4d7c4f" />
          <circle cx="17" cy="30" r="6.5" fill="#d94f3d" />
          <circle cx="15.2" cy="28.2" r="1.8" fill="#f58b7c" />
          <circle cx="30" cy="26" r="5.5" fill="#c73e2c" />
          <circle cx="28.5" cy="24.5" r="1.5" fill="#f58b7c" />
          <path d="M21 12c1.5-2.5 4.5-2.5 6 0" stroke="#4d7c4f" strokeWidth="2" fill="none" />
        </svg>
      );
    case "basil":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 39V18" stroke="#3f6e44" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="16" cy="27" rx="7" ry="4.5" transform="rotate(-24 16 27)" fill="#4d8b55" />
          <ellipse cx="32" cy="27" rx="7" ry="4.5" transform="rotate(24 32 27)" fill="#3b7543" />
          <ellipse cx="18" cy="18" rx="6" ry="4" transform="rotate(-35 18 18)" fill="#62a168" />
          <ellipse cx="30" cy="18" rx="6" ry="4" transform="rotate(35 30 18)" fill="#4d8b55" />
          <ellipse cx="24" cy="13" rx="4.2" ry="6" fill="#70b274" />
        </svg>
      );
    case "marigold":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 40V25" stroke="#4d7c4f" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 33c-5-2-8 0-9 3 4 1 7 0 9-3Z" fill="#5b8e55" />
          <circle cx="24" cy="19" r="10.5" fill="#e6911e" />
          <circle cx="24" cy="19" r="7.5" fill="#f5b335" />
          <circle cx="24" cy="19" r="4.2" fill="#c96514" />
          <circle cx="17" cy="14" r="3" fill="#f7c454" />
          <circle cx="31" cy="14" r="3" fill="#f7c454" />
          <circle cx="17" cy="24" r="3" fill="#e6911e" />
          <circle cx="31" cy="24" r="3" fill="#e6911e" />
        </svg>
      );
    case "lavender":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M18 40L15 16M24 40V11M30 40L33 17" stroke="#5f7a61" strokeWidth="1.8" strokeLinecap="round" />
          {[14, 19, 24].map((y) => (
            <React.Fragment key={y}>
              <circle cx="24" cy={y} r="2.4" fill="#8b6cc9" />
              <circle cx="21.5" cy={y + 2} r="2" fill="#7353b3" />
              <circle cx="26.5" cy={y + 2} r="2" fill="#9c7ee0" />
            </React.Fragment>
          ))}
          {[17, 22].map((y) => (
            <React.Fragment key={`side-${y}`}>
              <circle cx="15" cy={y} r="2" fill="#8b6cc9" />
              <circle cx="33" cy={y + 1} r="2" fill="#9c7ee0" />
            </React.Fragment>
          ))}
        </svg>
      );
    case "strawberry":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 14c-6 0-11 4-11 8 4 0 8-2 11-5 3 3 7 5 11 5 0-4-5-8-11-8Z" fill="#4f8554" />
          <path d="M16 21c0-3 4-5 8-5s8 2 8 5c0 8-4.5 16-8 17-3.5-1-8-9-8-17Z" fill="#d44258" />
          <circle cx="21" cy="24" r="1" fill="#fde68a" />
          <circle cx="27" cy="24" r="1" fill="#fde68a" />
          <circle cx="24" cy="29" r="1" fill="#fde68a" />
          <circle cx="21.5" cy="33" r="0.9" fill="#fde68a" />
          <circle cx="26.5" cy="33" r="0.9" fill="#fde68a" />
        </svg>
      );
    case "mint":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 39V14" stroke="#2d7a5c" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M24 29c-6-5-12-3-13 2 5 3 10 2 13-2Z" fill="#329c74" />
          <path d="M24 29c6-5 12-3 13 2-5 3-10 2-13-2Z" fill="#27825f" />
          <path d="M24 21c-5-5-10-3-11 1 4 3 8 2 11-1Z" fill="#48b88c" />
          <path d="M24 21c5-5 10-3 11 1-4 3-8 2-11-1Z" fill="#329c74" />
          <ellipse cx="24" cy="12" rx="3.5" ry="5" fill="#5bd1a2" />
        </svg>
      );
    case "rosemary":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 40V11" stroke="#6c584c" strokeWidth="2.4" strokeLinecap="round" />
          {[14, 19, 24, 29, 34].map((y) => (
            <React.Fragment key={y}>
              <path d={`M24 ${y} L14 ${y - 5}`} stroke="#4a7c66" strokeWidth="2.2" strokeLinecap="round" />
              <path d={`M24 ${y} L34 ${y - 5}`} stroke="#5a9178" strokeWidth="2.2" strokeLinecap="round" />
            </React.Fragment>
          ))}
        </svg>
      );
    case "sunflower":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 41V24" stroke="#4d7c4f" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M24 34c-5-3-9-1-10 3 4 2 8 1 10-3Z" fill="#5b8e55" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <ellipse
              key={deg}
              cx="24"
              cy="10"
              rx="2.6"
              ry="6"
              fill="#eab308"
              transform={`rotate(${deg} 24 19)`}
            />
          ))}
          <circle cx="24" cy="19" r="6.2" fill="#5c3a21" />
          <circle cx="24" cy="19" r="4" fill="#784d2c" />
        </svg>
      );
    case "zucchini":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M13 24c4-6 10-9 16-8-4 5-10 8-16 8Z" fill="#5b8e55" />
          <path
            d="M15 31c5-5 14-8 21-6 3 .8 3 4.5.2 6.5-5 3.5-15 5.5-20 3.2-2.2-1-2.6-2.4-1.2-3.7Z"
            fill="#eab308"
          />
          <path d="M35 25c2-1 3.5 0 4 1.5" stroke="#4d7c4f" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "spinach":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <ellipse cx="18" cy="26" rx="7" ry="10" transform="rotate(-18 18 26)" fill="#2f7045" />
          <ellipse cx="30" cy="26" rx="7" ry="10" transform="rotate(18 30 26)" fill="#3b8554" />
          <ellipse cx="24" cy="23" rx="6.5" ry="11" fill="#469961" />
          <path d="M24 38V19" stroke="#8fd19e" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}
