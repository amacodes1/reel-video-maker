"use client";
import { Play, Search } from "lucide-react";
import { templates } from "@/lib/mock-data";
import { useState } from "react";

const cats = [
  "All",
  "Horror",
  "Finance",
  "Motivation",
  "Anime",
  "History",
  "Luxury",
];

export default function TemplatesPage() {
  const [cat, setCat] = useState("All");
  const list =
    cat === "All" ? templates : templates.filter((t) => t.category === cat);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-gradient">
          Templates marketplace
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Start from a winning format used by top creators.
        </p>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex gap-1 rounded-lg bg-secondary/60 p-1 flex-wrap">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${cat === c ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search templates…"
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-input/60 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {list.map((t) => (
          <div
            key={t.id}
            className="group rounded-2xl border border-border bg-gradient-surface overflow-hidden hover:border-primary/40 transition shadow-card"
          >
            <div
              className="aspect-[9/16] relative"
              style={{ background: t.gradient }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full glass text-[10px]">
                {t.category}
              </div>
              <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition">
                <div className="h-12 w-12 rounded-full bg-white/15 backdrop-blur grid place-items-center">
                  <Play className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="font-medium truncate">{t.title}</p>
              <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                <span>{t.creator}</span>
                <span>{t.uses.toLocaleString()} uses</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


