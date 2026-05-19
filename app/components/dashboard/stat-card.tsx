"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  delta,
  icon,
  accent,
  index = 0,
}: {
  label: string;
  value: string;
  delta?: string;
  icon: React.ReactNode;
  accent?: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-gradient-surface p-5 shadow-card"
    >
      <div
        className={cn(
          "absolute -top-12 -right-10 h-32 w-32 rounded-full blur-3xl opacity-40",
          accent ?? "bg-primary/40",
        )}
      />
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="h-8 w-8 grid place-items-center rounded-lg bg-secondary/60 text-foreground/80">
          {icon}
        </div>
      </div>
      <p className="mt-3 font-display text-3xl font-bold tracking-tight">
        {value}
      </p>
      {delta && <p className="mt-1 text-xs text-success">{delta}</p>}
    </motion.div>
  );
}
