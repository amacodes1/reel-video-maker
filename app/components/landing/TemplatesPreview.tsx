"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { templates } from "@/lib/mock-data";

export default function TemplatesPreview() {
  return (
    <section id="templates" className="py-28">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary">
              Templates
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-gradient">
              Start from a winning format.
            </h2>
          </div>
          <Link href="/dashboard/templates">
            <Button variant="outline" className="bg-secondary/40 border-border">
              Browse marketplace <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {templates.slice(0, 8).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="group relative aspect-[9/16] rounded-2xl overflow-hidden border border-border"
              style={{ background: t.gradient }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-3 left-3 px-2 py-1 rounded-full glass text-[10px] text-white">
                {t.category}
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-sm font-semibold text-white truncate">
                  {t.title}
                </p>
                <p className="text-[11px] text-white/60">
                  {t.uses.toLocaleString()} uses · {t.creator}
                </p>
              </div>
              <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition">
                <div className="h-12 w-12 rounded-full bg-white/15 backdrop-blur grid place-items-center">
                  <Play className="h-5 w-5 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
