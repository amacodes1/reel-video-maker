"use client";

import { motion } from "framer-motion";
import { Wand2, Mic, Film, Cpu, BarChart3, CalendarDays } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Wand2,
      title: "AI Script Director",
      desc: "Hook scores, retention models, and CTA generation.",
    },
    {
      icon: Mic,
      title: "Voice Studio",
      desc: "30+ cinematic voices with emotion sliders.",
    },
    {
      icon: Film,
      title: "Browser Editor",
      desc: "Pro-grade timeline, captions, transitions and effects.",
    },
    {
      icon: Cpu,
      title: "Render Cloud",
      desc: "GPU rendering with live progress and retries.",
    },
    {
      icon: BarChart3,
      title: "Creator Analytics",
      desc: "Views, retention, CTR and AI insight cards.",
    },
    {
      icon: CalendarDays,
      title: "Auto Scheduler",
      desc: "Cross-post to TikTok, Shorts, Reels at peak hours.",
    },
  ];
  return (
    <section id="features" className="py-28 relative">
      <div className="absolute inset-0 bg-gradient-glow opacity-40" />
      <div className="relative max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-primary">
            Features
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-gradient">
            Your faceless studio, fully automated.
          </h2>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-card/60 p-6 hover:border-primary/40 transition-colors group"
            >
              <div className="h-10 w-10 rounded-xl glass grid place-items-center group-hover:shadow-glow-sm transition">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
