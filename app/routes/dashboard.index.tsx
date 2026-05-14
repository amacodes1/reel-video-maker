"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Eye,
  Film,
  Heart,
  Cpu,
  TrendingUp,
  Sparkles,
  Play,
  ArrowUpRight,
  Plus,
} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { StatCard } from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import {
  analyticsData,
  projects,
  templates,
  notifications,
} from "@/lib/mock-data";

export default function DashboardHome() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            Welcome back, Mira
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold mt-1 text-gradient">
            Your AI studio
          </h1>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/templates">
            <Button variant="outline" className="bg-secondary/40 border-border">
              Browse templates
            </Button>
          </Link>
          <Link href="/dashboard/create">
            <Button className="bg-gradient-primary hover:opacity-90 shadow-glow-sm">
              <Plus className="h-4 w-4 mr-1.5" /> New project
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total videos"
          value="142"
          delta="+12 this week"
          icon={<Film className="h-4 w-4" />}
          index={0}
        />
        <StatCard
          label="Views"
          value="2.4M"
          delta="+312% vs last 30d"
          icon={<Eye className="h-4 w-4" />}
          accent="bg-accent/40"
          index={1}
        />
        <StatCard
          label="Engagement"
          value="9.2%"
          delta="+1.4 pp"
          icon={<Heart className="h-4 w-4" />}
          accent="bg-warning/40"
          index={2}
        />
        <StatCard
          label="Render credits"
          value="1,240"
          delta="62% used"
          icon={<Cpu className="h-4 w-4" />}
          accent="bg-success/40"
          index={3}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 rounded-2xl border border-border bg-gradient-surface p-6 shadow-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-lg font-semibold">
                Performance
              </h2>
              <p className="text-xs text-muted-foreground">
                Views & retention · last 14 days
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs text-success">
              <TrendingUp className="h-3.5 w-3.5" /> +312%
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="oklch(0.65 0.22 290)"
                      stopOpacity={0.6}
                    />
                    <stop
                      offset="100%"
                      stopColor="oklch(0.65 0.22 290)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="oklch(0.6 0.22 250)"
                      stopOpacity={0.5}
                    />
                    <stop
                      offset="100%"
                      stopColor="oklch(0.6 0.22 250)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(1 0 0 / 0.06)" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="oklch(0.65 0.02 270)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="oklch(0.65 0.02 270)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "oklch(0.18 0.02 270)",
                    border: "1px solid oklch(0.28 0.02 270)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="oklch(0.65 0.22 290)"
                  fill="url(#g1)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="watch"
                  stroke="oklch(0.6 0.22 250)"
                  fill="url(#g2)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center shadow-glow-sm">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <h2 className="font-display text-lg font-semibold">
              AI suggestions
            </h2>
          </div>
          <ul className="space-y-3">
            {[
              "Try a horror reel using the ‘Whispered’ voice — trending up 38%.",
              "Add a stronger 1-second hook to ‘Lost City Beneath Sahara’.",
              "Schedule Finance reels at 7:42 PM EST for peak CTR.",
            ].map((s, i) => (
              <li
                key={i}
                className="rounded-xl border border-border/70 bg-card/40 p-3 text-sm text-foreground/90 hover:border-primary/40 transition cursor-pointer"
              >
                {s}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold">
              Recent projects
            </h2>
            <Link
              href="/dashboard/projects"
              className="text-xs text-primary hover:underline inline-flex items-center gap-1"
            >
              View all <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {projects.slice(0, 6).map((p) => (
              <div
                key={p.id}
                className="group relative aspect-[9/16] rounded-xl overflow-hidden border border-border"
                style={{ background: p.thumbnail }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded-full glass text-[10px] capitalize">
                  {p.status}
                </div>
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="text-xs font-medium text-white truncate">
                    {p.title}
                  </p>
                  <p className="text-[10px] text-white/60">
                    {p.duration} · {p.niche}
                  </p>
                </div>
                <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition">
                  <div className="h-10 w-10 rounded-full bg-white/15 backdrop-blur grid place-items-center">
                    <Play className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold mb-4">Activity</h2>
          <ul className="space-y-3">
            {notifications.map((n) => (
              <li key={n.id} className="flex gap-3 text-sm">
                <span
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${n.unread ? "bg-primary shadow-glow-sm" : "bg-muted-foreground/40"}`}
                />
                <div>
                  <p className="font-medium">{n.title}</p>
                  <p className="text-xs text-muted-foreground">{n.body}</p>
                  <p className="text-[10px] text-muted-foreground/70 mt-0.5">
                    {n.time}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold">
            Trending templates
          </h2>
          <Link
            href="/dashboard/templates"
            className="text-xs text-primary hover:underline"
          >
            Browse all
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {templates.slice(0, 6).map((t) => (
            <div
              key={t.id}
              className="aspect-[9/16] rounded-xl border border-border overflow-hidden relative"
              style={{ background: t.gradient }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <p className="text-[11px] text-white truncate">{t.title}</p>
                <p className="text-[9px] text-white/60">
                  {t.uses.toLocaleString()} uses
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


