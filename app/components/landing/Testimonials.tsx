"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  const ts = [
    {
      name: "Eva K.",
      role: "Faceless creator · 1.2M followers",
      body: "I went from 1 video a week to 5 a day. Watch time tripled in 30 days.",
    },
    {
      name: "Marcus L.",
      role: "Finance niche",
      body: "The AI Director hooks alone are worth the subscription. Insane retention.",
    },
    {
      name: "Aiko T.",
      role: "Anime channel",
      body: "The editor feels like CapCut for AI. Captions and beat-cut sync are perfect.",
    },
  ];
  return (
    <section className="py-28">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-primary">
            Loved by creators
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-gradient">
            From 0 to 1M views.
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {ts.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-gradient-surface p-6"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className="h-3.5 w-3.5 fill-warning text-warning"
                  />
                ))}
              </div>
              <p className="mt-4 text-foreground/90">&quot;{t.body}&quot;</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-gradient-primary" />
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
