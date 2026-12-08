"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "AI-generated saree style concepts · not current product listings",
  "Vasavi Shopping Mall · Godavarikhani, Telangana",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((current) => (current + 1) % MESSAGES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-wine text-paper">
      <div className="container-page flex min-h-9 items-center justify-center px-3 py-2">
        <p key={index} className="animate-fade-in text-center text-[10px] font-semibold tracking-[0.13em] uppercase sm:text-[11px]" aria-live="polite">
          {MESSAGES[index]}
        </p>
      </div>
    </div>
  );
}
