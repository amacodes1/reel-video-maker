"use client";
import { Upload, Type, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BrandKit() {
  const colors = [
    "#7c3aed",
    "#2563eb",
    "#10b981",
    "#f59e0b",
    "#ec4899",
    "#0ea5e9",
    "#fbbf24",
    "#0f172a",
  ];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-gradient">
          Brand kit
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Your fonts, colors, intros and watermark in one place.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center shadow-glow-sm">
              <Upload className="h-4 w-4 text-primary-foreground" />
            </div>
            <h2 className="font-display font-semibold">Logos</h2>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-xl border-2 border-dashed border-border grid place-items-center text-muted-foreground text-xs"
              >
                Drop logo
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center shadow-glow-sm">
              <Palette className="h-4 w-4 text-primary-foreground" />
            </div>
            <h2 className="font-display font-semibold">Colors</h2>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {colors.map((c) => (
              <div
                key={c}
                className="aspect-square rounded-xl border border-border"
                style={{ background: c }}
              />
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full mt-3 bg-secondary/40 border-border"
          >
            Add color
          </Button>
        </div>
        <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center shadow-glow-sm">
              <Type className="h-4 w-4 text-primary-foreground" />
            </div>
            <h2 className="font-display font-semibold">Typography</h2>
          </div>
          <div className="space-y-2">
            {[
              { n: "Space Grotesk", w: "Bold", sz: 32 },
              { n: "Inter", w: "Regular", sz: 16 },
              { n: "JetBrains Mono", w: "Medium", sz: 14 },
            ].map((f) => (
              <div
                key={f.n}
                className="rounded-lg border border-border/70 bg-card/40 p-3"
              >
                <p className="font-display" style={{ fontSize: f.sz }}>
                  {f.n}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {f.w} · {f.sz}px
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
        <h2 className="font-display font-semibold mb-4">Caption preview</h2>
        <div
          className="aspect-video max-w-2xl mx-auto rounded-xl overflow-hidden relative"
          style={{ background: "linear-gradient(135deg,#7c3aed,#1e293b)" }}
        >
          <div className="absolute inset-0 grid place-items-center">
            <p
              className="font-display text-3xl font-bold text-white"
              style={{ textShadow: "0 2px 24px rgba(0,0,0,0.6)" }}
            >
              This is how captions look
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


