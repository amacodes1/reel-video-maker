"use client";

import { motion } from "framer-motion";
import { Wand2, Mic, Layers, CalendarDays } from "lucide-react";

export default function Workflow() {
  const steps = [
    {
      icon: Wand2,
      title: "Generate script",
      desc: "AI Director writes hooks, scenes, and CTAs tuned for retention.",
    },
    {
      icon: Mic,
      title: "Pick a voice",
      desc: "Cinematic voices with emotion, accent and tempo controls.",
    },
    {
      icon: Layers,
      title: "Auto-edit visuals",
      desc: "Stock + AI footage cut to the beat with captions baked in.",
    },
    {
      icon: CalendarDays,
      title: "Schedule & ship",
      desc: "Post to TikTok, Shorts and Reels at optimal times.",
    },
  ];
  return (
    <section id="workflow" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-primary">
            Workflow
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-gradient">
            From idea to viral in 4 minutes.
          </h2>
          <p className="mt-4 text-muted-foreground">
            A full creator stack — script, voice, edit, schedule — orchestrated
            by one AI.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative group rounded-2xl border border-border bg-gradient-surface p-6 shadow-card overflow-hidden"
            >
              <div className="absolute -top-12 -right-10 h-32 w-32 rounded-full bg-primary/30 blur-3xl opacity-0 group-hover:opacity-100 transition" />
              <div className="text-xs text-muted-foreground">Step {i + 1}</div>
              <div className="mt-3 h-10 w-10 rounded-xl bg-gradient-primary grid place-items-center shadow-glow-sm">
                <s.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
