"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Play, Wand2, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { templates } from "@/lib/mock-data";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[420px] w-[820px] rounded-full bg-primary/30 blur-[120px] animate-glow-pulse" />

      <div className="relative max-w-6xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          New · Cinematic AI Director v2 is live
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-6 font-display text-5xl md:text-7xl font-bold tracking-tight text-gradient leading-[1.05]"
        >
          Create viral faceless videos
          <br />
          with AI.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground"
        >
          Script, voice, edit, render and schedule cinematic shorts for TikTok,
          Shorts and Reels — without ever showing your face.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link href="/signup">
            <Button
              size="lg"
              className="bg-gradient-primary hover:opacity-90 shadow-glow h-12 px-6 text-base"
            >
              Start creating free <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            className="h-12 px-6 text-base bg-secondary/40 border-border"
          >
            <Play className="mr-1.5 h-4 w-4" /> Watch 60-sec demo
          </Button>
        </motion.div>

        <p className="mt-5 text-xs text-muted-foreground">
          No credit card · 5 free renders · Cancel anytime
        </p>

        {/* Floating dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="relative rounded-3xl border border-border bg-gradient-surface shadow-elegant overflow-hidden border-gradient">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/60">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
              <span className="ml-3 text-xs text-muted-foreground">
                reelvideomaker.app — Studio
              </span>
            </div>
            <div className="grid grid-cols-12 gap-4 p-5">
              <div className="col-span-3 space-y-3">
                {[
                  "Dashboard",
                  "Projects",
                  "AI Script",
                  "Voiceover",
                  "Editor",
                  "Analytics",
                ].map((l, i) => (
                  <div
                    key={l}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${i === 2 ? "bg-secondary text-foreground" : "text-muted-foreground"}`}
                  >
                    <div className="h-3 w-3 rounded bg-primary/70" /> {l}
                  </div>
                ))}
              </div>
              <div className="col-span-9 grid grid-cols-3 gap-3">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="aspect-[9/16] rounded-xl border border-border overflow-hidden relative"
                    style={{ background: templates[i].gradient }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-[10px] text-white/90 font-medium truncate">
                        {templates[i].title}
                      </p>
                      <p className="text-[9px] text-white/60">
                        {templates[i].category}
                      </p>
                    </div>
                    <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-black/40 grid place-items-center backdrop-blur">
                      <Play className="h-2.5 w-2.5 text-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:flex absolute -left-10 top-24 glass rounded-xl px-4 py-3 items-center gap-3 shadow-elegant"
          >
            <div className="h-9 w-9 rounded-lg bg-gradient-primary grid place-items-center">
              <Wand2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="text-left">
              <p className="text-xs text-muted-foreground">AI Script</p>
              <p className="text-sm font-medium">Hook score 94</p>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:flex absolute -right-8 top-44 glass rounded-xl px-4 py-3 items-center gap-3 shadow-elegant"
          >
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 grid place-items-center">
              <BarChart3 className="h-4 w-4 text-white" />
            </div>
            <div className="text-left">
              <p className="text-xs text-muted-foreground">Last 7 days</p>
              <p className="text-sm font-medium">+312% views</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Animated metrics */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { v: "24M+", l: "Videos rendered" },
            { v: "180K", l: "Active creators" },
            { v: "1.2B", l: "Views generated" },
            { v: "4.9★", l: "Average rating" },
          ].map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border bg-card/40 px-4 py-5"
            >
              <p className="font-display text-2xl md:text-3xl font-bold text-gradient">
                {m.v}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{m.l}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
