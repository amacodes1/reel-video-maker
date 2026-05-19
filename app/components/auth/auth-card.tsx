"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Film, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";

const DEMO_EMAIL = "demo@reelvideomaker.app";
const DEMO_PASSWORD = "demo1234";

type Field = { label: string; type: string; placeholder?: string };

export function AuthCard({
  title,
  subtitle,
  fields,
  cta,
  footer,
  social = true,
  isSignup = false,
}: {
  title: string;
  subtitle: string;
  fields: Field[];
  cta: string;
  footer: React.ReactNode;
  social?: boolean;
  isSignup?: boolean;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  function handleChange(label: string, value: string) {
    setValues((prev) => ({ ...prev, [label]: value }));
    setError("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const email = values["Email"] ?? "";
    const password = values["Password"] ?? "";

    if (isSignup) {
      // Any valid-looking signup goes through
      if (!email || !password || password.length < 8) {
        setError("Please fill in all fields (password min 8 chars).");
        return;
      }
      router.push("/dashboard");
      return;
    }

    // Login — accept demo credentials
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      router.push("/dashboard");
    } else {
      setError(
        `Invalid credentials. Use demo credentials below.`
      );
    }
  }

  function fillDemo() {
    setValues({ Email: DEMO_EMAIL, Password: DEMO_PASSWORD });
    setError("");
  }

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

          {/* Demo credentials banner */}
          {!isSignup && (
            <div className="mt-5 rounded-lg border border-primary/30 bg-primary/10 px-4 py-3 text-xs space-y-1">
              <p className="font-semibold text-primary">Demo credentials</p>
              <p className="text-muted-foreground">
                Email: <span className="text-foreground font-mono">{DEMO_EMAIL}</span>
              </p>
              <p className="text-muted-foreground">
                Password: <span className="text-foreground font-mono">{DEMO_PASSWORD}</span>
              </p>
              <button
                type="button"
                onClick={fillDemo}
                className="mt-1 text-primary hover:underline font-medium"
              >
                Fill automatically →
              </button>
            </div>
          )}

          {social && (
            <div className="mt-6 grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                className="bg-secondary/40 border-border"
                onClick={() => router.push("/dashboard")}
              >
                Google
              </Button>
              <Button
                type="button"
                variant="outline"
                className="bg-secondary/40 border-border"
                onClick={() => router.push("/dashboard")}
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

          <form className="space-y-4" onSubmit={handleSubmit}>
            {fields.map((f) => (
              <div key={f.label}>
                <label className="text-xs font-medium text-muted-foreground">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={values[f.label] ?? ""}
                  onChange={(e) => handleChange(f.label, e.target.value)}
                  className="mt-1.5 w-full h-11 rounded-lg bg-input/60 border border-border px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
                />
              </div>
            ))}

            {error && (
              <p className="text-xs text-destructive">{error}</p>
            )}

            <Button
              type="submit"
              className="w-full h-11 bg-gradient-primary hover:opacity-90 shadow-glow-sm"
            >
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
