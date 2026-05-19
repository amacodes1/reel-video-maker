"use client";
import { Play, Pause, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { voices } from "@/lib/mock-data";
import { useState } from "react";

export default function VoiceStudio() {
  const [selected, setSelected] = useState(voices[0].id);
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-4">
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-gradient">
            Voiceover Studio
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Cinematic AI voices with full emotion control.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {voices.map((v) => (
            <div
              key={v.id}
              onClick={() => setSelected(v.id)}
              className={`rounded-2xl border p-4 cursor-pointer transition ${selected === v.id ? "border-primary/60 shadow-glow-sm bg-gradient-surface" : "border-border bg-card/40 hover:border-primary/30"}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-12 w-12 rounded-full bg-linear-to-br ${v.color} grid place-items-center`}
                >
                  <Mic className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{v.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {v.tone} · {v.language}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPlaying(playing === v.id ? null : v.id);
                  }}
                  className="h-9 w-9 rounded-full bg-secondary grid place-items-center hover:bg-primary/30 transition"
                >
                  {playing === v.id ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <div className="mt-4 flex items-end gap-0.5 h-10">
                {Array.from({ length: 48 }).map((_, i) => {
                  const h =
                    10 + Math.abs(Math.sin(i * 0.6 + v.id.charCodeAt(0))) * 90;
                  return (
                    <div
                      key={i}
                      className={`flex-1 rounded-sm ${playing === v.id ? "bg-gradient-primary" : "bg-muted"}`}
                      style={{ height: `${h}%` }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="rounded-2xl border border-border bg-gradient-surface p-5 shadow-card space-y-5 h-fit">
        <h2 className="font-display text-base font-semibold">Voice settings</h2>
        {[
          { label: "Emotion", value: "Cinematic" },
          { label: "Speed", value: "1.0×" },
          { label: "Pitch", value: "0" },
          { label: "Energy", value: "Med-High" },
        ].map((s) => (
          <div key={s.label}>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-muted-foreground">{s.label}</span>
              <span>{s.value}</span>
            </div>
            <div className="h-1.5 rounded-full bg-muted relative">
              <div className="absolute inset-y-0 left-0 w-2/3 rounded-full bg-gradient-primary" />
              <div className="absolute -top-1 left-2/3 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-foreground border-2 border-background" />
            </div>
          </div>
        ))}
        <div>
          <p className="text-xs text-muted-foreground mb-1.5">Accent</p>
          <select title="select accent" className="w-full rounded-lg bg-input/60 border border-border p-2 text-sm">
            <option>US English</option>
            <option>UK English</option>
            <option>Australian</option>
            <option>Spanish (Neutral)</option>
          </select>
        </div>
        <Button className="w-full bg-gradient-primary hover:opacity-90 shadow-glow-sm">
          Apply to project
        </Button>
      </aside>
    </div>
  );
}


