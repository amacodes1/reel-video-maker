"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { niches, voices } from "@/lib/mock-data";

const styles = [
  "Cinematic",
  "Minimal",
  "Documentary",
  "Anime Cut",
  "Horror Noir",
  "Luxury Glow",
];
const visualStyles = [
  "AI Cinematic",
  "Stock Mix",
  "Anime",
  "3D Render",
  "Hand-drawn",
  "B-Roll",
];

type FlowData = {
  niche?: string;
  style?: string;
  voice?: string;
  visual?: string;
};

function Selector({
  title,
  items,
  onPick,
}: {
  title: string;
  items: string[];
  onPick: (v: string) => void;
}) {
  return (
    <div>
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map((it) => (
          <button
            key={it}
            onClick={() => onPick(it)}
            className="rounded-xl border border-border bg-card/40 p-5 text-left hover:border-primary/60 hover:shadow-glow-sm transition group"
          >
            <div className="h-10 w-10 rounded-lg bg-gradient-primary opacity-80 group-hover:opacity-100 transition" />
            <p className="mt-3 font-medium">{it}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function CreateFlow() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FlowData>({});
  const steps = [
    "Niche",
    "Topic",
    "Style",
    "Voice",
    "Visuals",
    "Script",
    "Generate",
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-widest text-primary">
          Create project
        </p>
        <h1 className="font-display text-3xl font-bold mt-2 text-gradient">
          Start a new reel
        </h1>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-between mb-10">
        {steps.map((s, i) => (
          <div key={s} className="flex-1 flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`h-9 w-9 rounded-full grid place-items-center text-xs font-semibold transition ${
                  i < step
                    ? "bg-gradient-primary shadow-glow-sm"
                    : i === step
                      ? "bg-gradient-primary shadow-glow-sm"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <p
                className={`mt-2 text-[10px] uppercase tracking-wider ${i <= step ? "text-foreground" : "text-muted-foreground"}`}
              >
                {s}
              </p>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`flex-1 h-px mx-2 ${i < step ? "bg-gradient-primary" : "bg-border"}`}
              />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="rounded-2xl border border-border bg-gradient-surface p-8 shadow-card min-h-[360px]"
        >
          {step === 0 && (
            <Selector
              title="Choose your niche"
              items={niches}
              onPick={(v) => {
                setData({ ...data, niche: v });
                setStep(1);
              }}
            />
          )}
          {step === 1 && (
            <div>
              <h2 className="font-display text-xl font-semibold">
                What&apos;s the topic?
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Give the AI a one-liner and we&apos;ll do the rest.
              </p>
              <textarea
                rows={6}
                placeholder="e.g. &apos;The 5 deadliest investing mistakes Gen Z makes&apos;"
                className="mt-5 w-full rounded-lg bg-input/60 border border-border p-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
              />
            </div>
          )}
          {step === 2 && (
            <Selector
              title="Choose a video style"
              items={styles}
              onPick={(v) => {
                setData({ ...data, style: v });
                setStep(3);
              }}
            />
          )}
          {step === 3 && (
            <div>
              <h2 className="font-display text-xl font-semibold">
                Pick a voice
              </h2>
              <div className="mt-5 grid sm:grid-cols-2 gap-3">
                {voices.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => {
                      setData({ ...data, voice: v.id });
                      setStep(4);
                    }}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card/40 p-3 hover:border-primary/50 transition text-left"
                  >
                    <div
                      className={`h-10 w-10 rounded-full bg-gradient-to-br ${v.color}`}
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{v.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {v.tone} · {v.language}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
          {step === 4 && (
            <Selector
              title="Choose visual style"
              items={visualStyles}
              onPick={(v) => {
                setData({ ...data, visual: v });
                setStep(5);
              }}
            />
          )}
          {step === 5 && (
            <div>
              <h2 className="font-display text-xl font-semibold">
                Preview script
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Hook score 92 · Retention 88 · CTR 6.4%
              </p>
              <div className="mt-5 space-y-3 max-h-[260px] overflow-y-auto pr-2">
                {[
                  "[Scene 1 · Hook] Did you know 90% of new investors lose money in their first year?",
                  "[Scene 2] Mistake one: chasing every viral coin on TikTok.",
                  "[Scene 3] Mistake two: never reading a single financial statement.",
                  "[Scene 4] Mistake three: risking rent money on options.",
                  "[CTA] Follow for the 2 mistakes that actually break portfolios.",
                ].map((line, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border/70 bg-card/40 p-3 text-sm"
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          )}
          {step === 6 && (
            <div className="text-center py-8">
              <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-primary grid place-items-center shadow-glow animate-glow-pulse">
                <Sparkles className="h-7 w-7 text-primary-foreground" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-gradient">
                Generating your reel…
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                This usually takes 90–120 seconds.
              </p>
              <div className="mt-6 max-w-md mx-auto h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-primary"
                  initial={{ width: 0 }}
                  animate={{ width: "78%" }}
                  transition={{ duration: 4 }}
                />
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-between">
        <Button
          variant="ghost"
          disabled={step === 0}
          onClick={() => setStep((s) => s - 1)}
        >
          <ArrowLeft className="h-4 w-4 mr-1.5" /> Back
        </Button>
        {step < steps.length - 1 ? (
          <Button
            onClick={() => setStep((s) => s + 1)}
            className="bg-gradient-primary hover:opacity-90 shadow-glow-sm"
          >
            Continue <ArrowRight className="h-4 w-4 ml-1.5" />
          </Button>
        ) : (
          <Button className="bg-gradient-primary hover:opacity-90 shadow-glow-sm">
            Open in editor
          </Button>
        )}
      </div>
    </div>
  );
}
