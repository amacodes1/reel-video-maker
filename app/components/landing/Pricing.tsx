"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      desc: "Try the studio.",
      features: ["5 renders / mo", "720p exports", "Watermark", "10 voices"],
      cta: "Start free",
    },
    {
      name: "Creator",
      price: "$19",
      desc: "For solo creators.",
      features: [
        "100 renders / mo",
        "1080p exports",
        "All voices",
        "Scheduler",
        "Brand kit",
      ],
      cta: "Choose Creator",
      featured: true,
    },
    {
      name: "Pro",
      price: "$49",
      desc: "Power creators.",
      features: [
        "500 renders / mo",
        "4K exports",
        "Premium voices",
        "Analytics+",
        "API access",
      ],
      cta: "Choose Pro",
    },
    {
      name: "Agency",
      price: "$129",
      desc: "For teams.",
      features: [
        "Unlimited renders",
        "Team seats",
        "Priority renders",
        "Custom voices",
        "SSO",
      ],
      cta: "Talk to sales",
    },
  ];
  return (
    <section id="pricing" className="py-28">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-primary">
            Pricing
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-gradient">
            Plans for every creator.
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-4 gap-4">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl border p-6 ${p.featured ? "border-primary/60 bg-gradient-surface shadow-glow-sm" : "border-border bg-card/40"}`}
            >
              {p.featured && (
                <div className="absolute -top-3 left-6 px-2 py-0.5 rounded-full bg-gradient-primary text-[10px] font-semibold">
                  MOST POPULAR
                </div>
              )}
              <p className="text-sm text-muted-foreground">{p.name}</p>
              <p className="mt-2 font-display text-4xl font-bold">
                {p.price}
                <span className="text-sm font-normal text-muted-foreground">
                  /mo
                </span>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
              <Button
                className={`w-full mt-5 ${p.featured ? "bg-gradient-primary hover:opacity-90 shadow-glow-sm" : ""}`}
                variant={p.featured ? "default" : "outline"}
              >
                {p.cta}
              </Button>
              <ul className="mt-6 space-y-2.5 text-sm">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-foreground/80"
                  >
                    <Check className="h-4 w-4 text-success" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
