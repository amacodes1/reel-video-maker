"use client";

import Link from "next/link";
import { Film, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTAFooter() {
  return (
    <section className="py-28">
      <div className="max-w-5xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-12 text-center border-gradient">
          <div className="absolute inset-0 bg-gradient-glow opacity-70" />
          <div className="relative">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient">
              Your next viral reel is one click away.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Join 180,000+ creators using AI to ship cinematic shorts every
              day.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="bg-gradient-primary hover:opacity-90 shadow-glow h-12 px-6"
                >
                  Start free <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-6 bg-secondary/40 border-border"
                >
                  Open studio
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <footer className="mt-16 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-gradient-primary grid place-items-center">
              <Film className="h-3 w-3 text-primary-foreground" />
            </div>
            <span>© 2026 ReelVideoMaker · Made for creators</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground">
              Terms
            </a>
            <a href="#" className="hover:text-foreground">
              Twitter
            </a>
            <a href="#" className="hover:text-foreground">
              YouTube
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
