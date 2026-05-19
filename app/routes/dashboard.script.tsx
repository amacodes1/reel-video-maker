"use client";
import { useState } from "react";
import { Sparkles, RefreshCw, Wand2, Zap, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

function Score({ label, value }: { label: string; value: number }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{value}/100</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full bg-gradient-primary"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function ScriptGen() {
  const [prompt, setPrompt] = useState("Top 5 mistakes new investors make");
  const [generating, setGenerating] = useState(false);

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-4 h-[calc(100vh-9rem)]">
      <div className="rounded-2xl border border-border bg-gradient-surface flex flex-col overflow-hidden shadow-card">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center shadow-glow-sm">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-base font-semibold">
                AI Script Director
              </h1>
              <p className="text-[11px] text-muted-foreground">
                v2 · trained on 4.2M viral shorts
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="bg-secondary/40 border-border"
          >
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Regenerate
          </Button>
        </div>

        <div className="px-6 py-4 border-b border-border">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={2}
            className="w-full rounded-lg bg-input/60 border border-border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
            placeholder="What's the topic?"
          />
          <div className="mt-3 flex items-center gap-2">
            <Button
              onClick={() => setGenerating(true)}
              className="bg-gradient-primary hover:opacity-90 shadow-glow-sm"
            >
              <Wand2 className="h-4 w-4 mr-1.5" /> Generate script
            </Button>
            <span className="text-xs text-muted-foreground">~ 2 credits</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {[
            {
              tag: "HOOK",
              text: "Did you know 90% of new investors lose money in their first year?",
            },
            {
              tag: "SCENE 1",
              text: "Mistake one: chasing every viral coin on TikTok.",
            },
            {
              tag: "SCENE 2",
              text: "Mistake two: never reading a financial statement.",
            },
            {
              tag: "SCENE 3",
              text: "Mistake three: risking rent money on options.",
            },
            {
              tag: "SCENE 4",
              text: "Mistake four: trusting influencers over fundamentals.",
            },
            {
              tag: "CTA",
              text: "Follow for the two mistakes that actually break portfolios.",
            },
          ].map((s, i) => (
            <div
              key={i}
              className="rounded-xl border border-border/70 bg-card/40 p-4 group hover:border-primary/40 transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-widest text-primary">
                  {s.tag}
                </span>
                <button className="text-[10px] text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition">
                  Regenerate
                </button>
              </div>
              <p className="mt-2 text-sm leading-relaxed">{s.text}</p>
            </div>
          ))}
          {generating && (
            <div className="rounded-xl border border-primary/40 bg-card/40 p-4">
              <div className="h-3 rounded animate-shimmer bg-secondary" />
              <div className="h-3 rounded animate-shimmer bg-secondary mt-2 w-3/4" />
            </div>
          )}
        </div>
      </div>

      <aside className="rounded-2xl border border-border bg-gradient-surface p-5 shadow-card space-y-5 overflow-y-auto">
        <div>
          <h2 className="text-sm font-semibold mb-3">Performance score</h2>
          <Score label="Hook" value={94} />
          <Score label="Retention" value={88} />
          <Score label="CTR" value={71} />
        </div>
        <div>
          <h2 className="text-sm font-semibold mb-2">Suggested CTAs</h2>
          <ul className="space-y-2 text-sm">
            {[
              "Follow for part 2.",
              "Save before this gets deleted.",
              "Comment ‘money’ for the playbook.",
            ].map((c, i) => (
              <li
                key={i}
                className="rounded-lg border border-border/70 bg-card/40 p-2.5 flex items-center justify-between hover:border-primary/40 cursor-pointer"
              >
                {c}
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold mb-2">Hashtags</h2>
          <div className="flex flex-wrap gap-1.5">
            {[
              "#investing",
              "#fintok",
              "#money",
              "#stocks",
              "#cryptotips",
              "#wealth",
              "#genz",
            ].map((h) => (
              <span
                key={h}
                className="px-2 py-1 rounded-full bg-secondary text-xs"
              >
                {h}
              </span>
            ))}
          </div>
        </div>
        <Button className="w-full bg-gradient-primary hover:opacity-90 shadow-glow-sm">
          <Zap className="h-4 w-4 mr-1.5" /> Send to editor
        </Button>
      </aside>
    </div>
  );
}




