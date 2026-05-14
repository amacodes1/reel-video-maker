"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Film, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Field = { label: string; type: string; placeholder?: string };

export function AuthCard({
  title,
  subtitle,
  fields,
  cta,
  footer,
  social = true,
}: {
  title: string;
  subtitle: string;
  fields: Field[];
  cta: string;
  footer: React.ReactNode;
  social?: boolean;
}) {
  return (
    <div className="min-h-screen relative grid place-items-center px-4 py-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-120 w-170 rounded-full bg-primary/30 blur-[120px] animate-glow-pulse" />
      <div className="absolute inset-0 grid-pattern opacity-30 mask-[radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <Link href="/" className="flex items-center justify-center gap-2 mb-6">
          <div className="h-9 w-9 rounded-lg bg-gradient-primary shadow-glow-sm grid place-items-center">
            <Film className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display font-semibold tracking-tight text-lg">
            ReelVideoMaker
          </span>
        </Link>

        <div className="glass-strong rounded-2xl p-7 shadow-elegant border-gradient">
          <h1 className="font-display text-2xl font-bold tracking-tight">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>

          {social && (
            <div className="mt-6 grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className="bg-secondary/40 border-border"
              >
                Google
              </Button>
              <Button
                variant="outline"
                className="bg-secondary/40 border-border"
              >
                GitHub
              </Button>
            </div>
          )}
          {social && (
            <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex-1 h-px bg-border" /> or continue with email{" "}
              <span className="flex-1 h-px bg-border" />
            </div>
          )}

          <form className="space-y-4">
            {fields.map((f) => (
              <div key={f.label}>
                <label className="text-xs font-medium text-muted-foreground">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  className="mt-1.5 w-full h-11 rounded-lg bg-input/60 border border-border px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
                />
              </div>
            ))}
            <Button className="w-full h-11 bg-gradient-primary hover:opacity-90 shadow-glow-sm">
              {cta} <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            {footer}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
