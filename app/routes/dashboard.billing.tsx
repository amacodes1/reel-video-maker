"use client";
import { Check, CreditCard, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  { name: "Free", price: 0, features: ["5 renders / mo", "720p", "Watermark"] },
  {
    name: "Creator",
    price: 19,
    features: ["100 renders", "1080p", "All voices", "Scheduler"],
    featured: true,
    current: true,
  },
  {
    name: "Pro",
    price: 49,
    features: ["500 renders", "4K", "Premium voices", "API"],
  },
  {
    name: "Agency",
    price: 129,
    features: ["Unlimited", "Team seats", "SSO", "Custom voices"],
  },
];

const invoices = [
  { id: "INV-2026-005", date: "May 1, 2026", amount: "$19.00", status: "Paid" },
  { id: "INV-2026-004", date: "Apr 1, 2026", amount: "$19.00", status: "Paid" },
  { id: "INV-2026-003", date: "Mar 1, 2026", amount: "$19.00", status: "Paid" },
];

export default function Billing() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-gradient">
          Billing
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your plan and usage.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card grid md:grid-cols-3 gap-6">
        {[
          { l: "Renders", v: "62 / 100", w: 62 },
          { l: "Storage", v: "4.2 / 20 GB", w: 21 },
          { l: "Team seats", v: "4 / 5", w: 80 },
        ].map((u) => (
          <div key={u.l}>
            <p className="text-xs text-muted-foreground">{u.l}</p>
            <p className="mt-1 font-display text-xl font-bold">{u.v}</p>
            <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-gradient-primary"
                style={{ width: `${u.w}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative rounded-2xl border p-6 ${p.featured ? "border-primary/60 bg-gradient-surface shadow-glow-sm" : "border-border bg-card/40"}`}
          >
            {p.current && (
              <div className="absolute -top-3 left-6 px-2 py-0.5 rounded-full bg-success/20 text-success text-[10px] font-semibold">
                CURRENT
              </div>
            )}
            <p className="text-sm text-muted-foreground">{p.name}</p>
            <p className="mt-2 font-display text-3xl font-bold">
              ${p.price}
              <span className="text-sm font-normal text-muted-foreground">
                /mo
              </span>
            </p>
            <Button
              className={`w-full mt-4 ${p.featured ? "bg-gradient-primary hover:opacity-90 shadow-glow-sm" : ""}`}
              variant={p.featured ? "default" : "outline"}
            >
              {p.current ? "Current plan" : "Choose"}
            </Button>
            <ul className="mt-5 space-y-2 text-xs">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2 text-foreground/80">
                  <Check className="h-3.5 w-3.5 text-success shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <h2 className="font-display text-base font-semibold mb-4">
            Payment method
          </h2>
          <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-card/40 p-4">
            <div className="h-9 w-9 rounded-lg bg-gradient-primary grid place-items-center">
              <CreditCard className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">Visa ending in 4242</p>
              <p className="text-xs text-muted-foreground">Expires 09/28</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="bg-secondary/40 border-border"
            >
              Update
            </Button>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <h2 className="font-display text-base font-semibold mb-4">
            Invoices
          </h2>
          <ul className="divide-y divide-border/60">
            {invoices.map((i) => (
              <li
                key={i.id}
                className="flex items-center justify-between py-3 text-sm"
              >
                <div>
                  <p className="font-medium">{i.id}</p>
                  <p className="text-xs text-muted-foreground">{i.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span>{i.amount}</span>
                  <span className="text-success text-xs">{i.status}</span>
                  <button title="download" className="text-muted-foreground hover:text-foreground">
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}


