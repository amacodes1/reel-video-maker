"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const items = [
    {
      q: "What is a faceless video?",
      a: "A short-form video that doesn't show your face — narrated by AI voiceover with cinematic visuals, captions and music.",
    },
    {
      q: "Do I own the videos I create?",
      a: "Yes. All generated videos, scripts and voiceovers are yours to publish commercially.",
    },
    {
      q: "Which platforms does the scheduler support?",
      a: "TikTok, YouTube Shorts, Instagram Reels and Facebook Reels — with optimal-time suggestions.",
    },
    {
      q: "Can I use my own voice?",
      a: "Yes. Clone your voice on Pro and Agency plans with our voice training studio.",
    },
    {
      q: "Do you offer team seats?",
      a: "Agency includes unlimited seats with roles, comments and shared brand kits.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-28">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center">
          <p className="text-xs uppercase tracking-widest text-primary">FAQ</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-gradient">
            Questions, answered.
          </h2>
        </div>
        <div className="mt-10 space-y-3">
          {items.map((it, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card/40 overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between text-left px-5 py-4"
              >
                <span className="font-medium">{it.q}</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-sm text-muted-foreground">
                  {it.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
