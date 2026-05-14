"use client";
import { Upload, Search, Filter, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const tabs = ["All", "AI Generated", "Stock", "Uploads", "Audio"] as const;
const items = Array.from({ length: 18 }).map((_, i) => ({
  id: `m${i}`,
  type: i % 5 === 0 ? "audio" : "video",
  gradient: [
    "linear-gradient(135deg,#7c3aed,#2563eb)",
    "linear-gradient(135deg,#f59e0b,#dc2626)",
    "linear-gradient(135deg,#10b981,#0ea5e9)",
    "linear-gradient(135deg,#ec4899,#8b5cf6)",
    "linear-gradient(135deg,#1e293b,#7f1d1d)",
    "linear-gradient(135deg,#fbbf24,#1f2937)",
  ][i % 6],
  label: [
    "B-roll: city night",
    "Sahara desert",
    "Crypto chart",
    "Anime crowd",
    "Forest fog",
    "Penthouse view",
  ][i % 6],
}));

export default function MediaLibrary() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-gradient">
            Media library
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            All your assets in one place.
          </p>
        </div>
        <Button className="bg-gradient-primary hover:opacity-90 shadow-glow-sm">
          <Upload className="h-4 w-4 mr-1.5" /> Upload
        </Button>
      </div>

      <div className="rounded-2xl border-2 border-dashed border-border bg-card/30 p-10 text-center">
        <div className="mx-auto h-12 w-12 rounded-xl bg-gradient-primary grid place-items-center shadow-glow-sm">
          <Upload className="h-5 w-5 text-primary-foreground" />
        </div>
        <p className="mt-3 font-medium">Drop files to upload</p>
        <p className="text-xs text-muted-foreground">
          MP4, MOV, MP3, WAV, PNG, JPG · up to 2GB
        </p>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex gap-1 rounded-lg bg-secondary/60 p-1">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${tab === t ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search assets…"
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-input/60 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          className="bg-secondary/40 border-border"
        >
          <Filter className="h-3.5 w-3.5 mr-1.5" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
        {items.map((it) => (
          <div
            key={it.id}
            className="group aspect-square rounded-xl border border-border overflow-hidden relative"
            style={{ background: it.gradient }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-2 left-2 right-2">
              <p className="text-[11px] text-white truncate">{it.label}</p>
              <p className="text-[9px] text-white/60 uppercase">{it.type}</p>
            </div>
            <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition">
              <div className="h-9 w-9 rounded-full bg-white/15 backdrop-blur grid place-items-center">
                <Play className="h-3.5 w-3.5 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


