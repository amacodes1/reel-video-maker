"use client";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const platforms = [
  { name: "TikTok", color: "from-pink-500 to-violet-500" },
  { name: "YouTube", color: "from-red-500 to-orange-500" },
  { name: "Instagram", color: "from-amber-400 to-pink-500" },
  { name: "Facebook", color: "from-blue-500 to-cyan-500" },
];

const events: Record<
  number,
  { title: string; platform: string; time: string }[]
> = {
  3: [
    {
      title: "Discipline beats motivation",
      platform: "TikTok",
      time: "7:42 PM",
    },
  ],
  6: [
    { title: "Lost city beneath Sahara", platform: "YouTube", time: "9:15 AM" },
  ],
  10: [{ title: "Crypto mistakes", platform: "Instagram", time: "6:30 PM" }],
  14: [{ title: "Stoic morning routine", platform: "TikTok", time: "8:00 AM" }],
  18: [
    {
      title: "Anime villains who were right",
      platform: "YouTube",
      time: "5:00 PM",
    },
  ],
  22: [
    {
      title: "Inside a $50M penthouse",
      platform: "Instagram",
      time: "1:15 PM",
    },
  ],
};

export default function Scheduler() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-gradient">
            Scheduler
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Plan and auto-publish across platforms.
          </p>
        </div>
        <Button className="bg-gradient-primary hover:opacity-90 shadow-glow-sm">
          <Plus className="h-4 w-4 mr-1.5" /> Schedule post
        </Button>
      </div>

      <div className="flex items-center gap-2">
        {platforms.map((p) => (
          <div
            key={p.name}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card/40 text-xs"
          >
            <div
              className={`h-2 w-2 rounded-full bg-gradient-to-br ${p.color}`}
            />{" "}
            {p.name}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold">May 2026</h2>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              Today
            </Button>
            <Button variant="ghost" size="sm">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 35 }).map((_, i) => {
            const day = i - 2;
            const ev = events[day];
            const valid = day > 0 && day <= 31;
            return (
              <div
                key={i}
                className={`min-h-[96px] rounded-lg border p-2 text-xs ${valid ? "border-border bg-card/30 hover:border-primary/30 transition" : "border-transparent"}`}
              >
                {valid && <p className="text-muted-foreground">{day}</p>}
                {ev?.map((e, k) => {
                  const p = platforms.find((p) => p.name === e.platform)!;
                  return (
                    <div
                      key={k}
                      className={`mt-1.5 rounded-md px-1.5 py-1 text-[10px] text-white bg-gradient-to-r ${p.color}`}
                    >
                      <p className="font-medium truncate">{e.title}</p>
                      <p className="opacity-80">{e.time}</p>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


