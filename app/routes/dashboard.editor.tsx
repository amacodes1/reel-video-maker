"use client";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Scissors,
  Type,
  Sparkles,
  Music,
  Image as ImageIcon,
  Wand2,
  Settings,
  Download,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const clips = [
  {
    id: 1,
    name: "Hook · City night",
    color: "from-violet-500 to-blue-500",
    w: 18,
    x: 0,
  },
  { id: 2, name: "Scene 1", color: "from-pink-500 to-rose-500", w: 22, x: 18 },
  { id: 3, name: "Scene 2", color: "from-amber-500 to-red-500", w: 20, x: 40 },
  {
    id: 4,
    name: "Scene 3",
    color: "from-emerald-500 to-cyan-500",
    w: 24,
    x: 60,
  },
  { id: 5, name: "CTA", color: "from-violet-600 to-fuchsia-500", w: 16, x: 84 },
];

export default function VideoEditor() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="-m-4 lg:-m-8 h-[calc(100vh-4rem)] flex flex-col bg-background">
      {/* Top toolbar */}
      <div className="h-14 border-b border-border glass-strong flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Undo2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Redo2 className="h-4 w-4" />
          </Button>
          <div className="w-px h-5 bg-border mx-1" />
          <p className="text-sm font-medium">
            5 Crypto Mistakes That Cost Millions
          </p>
          <span className="text-[10px] text-muted-foreground ml-2">
            · auto-saved
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="bg-secondary/40 border-border"
          >
            <Sparkles className="h-3.5 w-3.5 mr-1.5" /> AI enhance
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="bg-secondary/40 border-border"
          >
            <Settings className="h-3.5 w-3.5" />
          </Button>
          <Button
            size="sm"
            className="bg-gradient-primary hover:opacity-90 shadow-glow-sm"
          >
            <Download className="h-3.5 w-3.5 mr-1.5" /> Export
          </Button>
        </div>
      </div>

      <div className="flex-1 flex min-h-0">
        {/* Left assets */}
        <aside className="w-[230px] border-r border-border bg-sidebar flex flex-col shrink-0">
          <div className="p-3 grid grid-cols-3 gap-1">
            {[
              { i: ImageIcon, l: "Media" },
              { i: Music, l: "Audio" },
              { i: Type, l: "Text" },
              { i: Sparkles, l: "Effects" },
              { i: Wand2, l: "AI" },
              { i: Layers, l: "Stickers" },
            ].map((t, i) => (
              <button
                key={i}
                className={`flex flex-col items-center gap-1 rounded-lg p-2 text-[10px] ${i === 0 ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/60"}`}
              >
                <t.i className="h-4 w-4" />
                {t.l}
              </button>
            ))}
          </div>
          <div className="px-3 pb-3 grid grid-cols-2 gap-2 overflow-y-auto">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-lg border border-border"
                style={{
                  background: `linear-gradient(135deg, hsl(${i * 36} 70% 50%), hsl(${i * 36 + 60} 70% 30%))`,
                }}
              />
            ))}
          </div>
        </aside>

        {/* Center preview */}
        <div className="flex-1 flex flex-col bg-black/30 min-w-0">
          <div className="flex-1 grid place-items-center p-6 overflow-hidden">
            <div
              className="relative aspect-[9/16] h-full max-h-full rounded-2xl overflow-hidden border border-border shadow-elegant"
              style={{ background: "linear-gradient(135deg,#7c3aed,#1e293b)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
              <div className="absolute top-6 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full glass text-[10px]">
                9:16 · 1080×1920
              </div>
              <div className="absolute bottom-20 left-4 right-4 text-center">
                <p
                  className="font-display text-2xl font-bold text-white drop-shadow"
                  style={{ textShadow: "0 2px 24px rgba(0,0,0,0.6)" }}
                >
                  Mistake #1: chasing every viral coin
                </p>
              </div>
              <button
                onClick={() => setPlaying(!playing)}
                className="absolute inset-0 grid place-items-center group"
              >
                <div className="h-16 w-16 rounded-full bg-white/15 backdrop-blur grid place-items-center group-hover:bg-white/25 transition">
                  {playing ? (
                    <Pause className="h-7 w-7 text-white" />
                  ) : (
                    <Play className="h-7 w-7 text-white" />
                  )}
                </div>
              </button>
            </div>
          </div>
          <div className="h-12 border-t border-border flex items-center justify-center gap-3 px-4">
            <Button variant="ghost" size="sm">
              <SkipBack className="h-4 w-4" />
            </Button>
            <Button
              onClick={() => setPlaying(!playing)}
              size="sm"
              className="bg-gradient-primary hover:opacity-90 shadow-glow-sm h-9 w-9 p-0 rounded-full"
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>
            <Button variant="ghost" size="sm">
              <SkipForward className="h-4 w-4" />
            </Button>
            <span className="text-xs text-muted-foreground tabular-nums">
              00:14 / 00:47
            </span>
          </div>
        </div>

        {/* Right settings */}
        <aside className="w-[280px] border-l border-border bg-sidebar p-4 space-y-4 overflow-y-auto shrink-0">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Caption
            </p>
            <div className="space-y-2">
              {[
                { l: "Font", v: "Inter Bold" },
                { l: "Size", v: "48 px" },
                { l: "Color", v: "#FFFFFF" },
                { l: "Animation", v: "Pop In" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="flex items-center justify-between rounded-lg bg-card/40 border border-border/70 px-3 py-2 text-xs"
                >
                  <span className="text-muted-foreground">{s.l}</span>
                  <span className="font-medium">{s.v}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Effects
            </p>
            <div className="grid grid-cols-3 gap-2">
              {["Glow", "Glitch", "Zoom", "Vignette", "Grain", "Shake"].map(
                (e) => (
                  <button
                    key={e}
                    className="aspect-square rounded-lg border border-border bg-card/40 text-[10px] hover:border-primary/40"
                  >
                    {e}
                  </button>
                ),
              )}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Animation
            </p>
            {["In", "Out", "Loop"].map((a) => (
              <div key={a} className="mb-2">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">{a}</span>
                  <span>0.4s</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted relative">
                  <div className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-primary" />
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Timeline */}
      <div className="h-[210px] border-t border-border bg-sidebar shrink-0 flex flex-col">
        <div className="h-9 border-b border-border flex items-center justify-between px-3">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm">
              <Scissors className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="sm">
              <Type className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="sm">
              <Music className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Button variant="ghost" size="sm">
              <ZoomOut className="h-3.5 w-3.5" />
            </Button>
            <span>100%</span>
            <Button variant="ghost" size="sm">
              <ZoomIn className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
        <div className="flex-1 overflow-x-auto p-3 space-y-2 relative">
          {/* Ruler */}
          <div className="flex h-4 text-[9px] text-muted-foreground">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="flex-1 border-l border-border/60 pl-1">
                {i * 5}s
              </div>
            ))}
          </div>
          {/* Tracks */}
          {[
            { label: "Video", clips, color: "primary" },
            {
              label: "Captions",
              clips: clips.map((c) => ({ ...c, name: "caption" })),
              color: "accent",
            },
            {
              label: "Audio",
              clips: [
                {
                  id: 1,
                  name: "VO · Atlas",
                  color: "from-emerald-500 to-cyan-500",
                  w: 96,
                  x: 0,
                },
              ],
              color: "success",
            },
          ].map((track) => (
            <div key={track.label} className="flex items-center gap-2">
              <div className="w-16 text-[10px] uppercase tracking-widest text-muted-foreground shrink-0">
                {track.label}
              </div>
              <div className="relative h-10 flex-1 bg-card/30 rounded-lg border border-border/60">
                {track.clips.map((c) => (
                  <div
                    key={c.id}
                    className={`absolute inset-y-1 rounded-md bg-gradient-to-r ${c.color} text-[10px] text-white px-2 flex items-center cursor-pointer hover:shadow-glow-sm transition border border-white/10`}
                    style={{ left: `${c.x}%`, width: `${c.w}%` }}
                  >
                    <span className="truncate">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {/* Playhead */}
          <div className="absolute top-3 bottom-3 left-[24%] w-px bg-primary shadow-glow-sm pointer-events-none">
            <div className="absolute -top-1 -translate-x-1/2 h-3 w-3 rounded-sm bg-primary rotate-45" />
          </div>
        </div>
      </div>
    </div>
  );
}


