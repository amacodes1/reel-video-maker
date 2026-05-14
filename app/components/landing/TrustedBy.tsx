"use client";

export default function TrustedBy() {
  const logos = [
    "Stripe",
    "Linear",
    "Notion",
    "Framer",
    "Loom",
    "Vercel",
    "Webflow",
    "Figma",
  ];
  return (
    <section className="py-12 border-y border-border/60 bg-card/20">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">
          Trusted by creator teams at
        </p>
        <div className="mt-6 overflow-hidden">
          <div className="flex gap-12 animate-marquee w-max">
            {[...logos, ...logos].map((l, i) => (
              <span
                key={i}
                className="text-2xl font-display font-semibold text-muted-foreground/70 whitespace-nowrap"
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
