"use client";
import {
  Eye,
  Clock,
  MousePointerClick,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { StatCard } from "@/components/dashboard/stat-card";
import { analyticsData } from "@/lib/mock-data";

const chartTip = {
  background: "oklch(0.18 0.02 270)",
  border: "1px solid oklch(0.28 0.02 270)",
  borderRadius: 8,
  fontSize: 12,
};

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-gradient">
          Analytics
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Creator performance · last 14 days
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Views"
          value="2.4M"
          delta="+312% vs prev"
          icon={<Eye className="h-4 w-4" />}
        />
        <StatCard
          label="Watch time"
          value="184k hrs"
          delta="+58%"
          icon={<Clock className="h-4 w-4" />}
          accent="bg-accent/40"
        />
        <StatCard
          label="CTR"
          value="6.4%"
          delta="+1.2 pp"
          icon={<MousePointerClick className="h-4 w-4" />}
          accent="bg-warning/40"
        />
        <StatCard
          label="Followers"
          value="+38.4k"
          delta="+212%"
          icon={<TrendingUp className="h-4 w-4" />}
          accent="bg-success/40"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <h2 className="font-display text-base font-semibold mb-4">
            Views over time
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData}>
                <defs>
                  <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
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
                </defs>
                <CartesianGrid stroke="oklch(1 0 0 / 0.06)" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="oklch(0.65 0.02 270)"
                  fontSize={11}
                />
                <YAxis stroke="oklch(0.65 0.02 270)" fontSize={11} />
                <Tooltip contentStyle={chartTip} />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="oklch(0.65 0.22 290)"
                  fill="url(#ag)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center shadow-glow-sm">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <h2 className="font-display text-base font-semibold">
              AI insights
            </h2>
          </div>
          <ul className="space-y-3 text-sm">
            {[
              { t: "Top hook", b: "‘Did you know 90%…’ retains 88% to 3s." },
              { t: "Best window", b: "Post Finance reels at 7:42 PM EST." },
              { t: "Risk", b: "Anime niche CTR dropped 12%, refresh hooks." },
            ].map((i, k) => (
              <li
                key={k}
                className="rounded-xl border border-border/70 bg-card/40 p-3"
              >
                <p className="text-xs uppercase tracking-widest text-primary">
                  {i.t}
                </p>
                <p className="mt-1 text-foreground/90">{i.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <h2 className="font-display text-base font-semibold mb-4">
            Retention curve
          </h2>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={analyticsData}>
                <CartesianGrid stroke="oklch(1 0 0 / 0.06)" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="oklch(0.65 0.02 270)"
                  fontSize={11}
                />
                <YAxis stroke="oklch(0.65 0.02 270)" fontSize={11} />
                <Tooltip contentStyle={chartTip} />
                <Line
                  type="monotone"
                  dataKey="watch"
                  stroke="oklch(0.6 0.22 250)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <h2 className="font-display text-base font-semibold mb-4">
            CTR by day
          </h2>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={analyticsData}>
                <CartesianGrid stroke="oklch(1 0 0 / 0.06)" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="oklch(0.65 0.02 270)"
                  fontSize={11}
                />
                <YAxis stroke="oklch(0.65 0.02 270)" fontSize={11} />
                <Tooltip contentStyle={chartTip} />
                <Bar
                  dataKey="ctr"
                  fill="oklch(0.65 0.22 290)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
        <h2 className="font-display text-base font-semibold mb-4">
          Best performing hooks
        </h2>
        <div className="grid md:grid-cols-3 gap-3">
          {[
            {
              t: "Did you know 90% of new investors lose money?",
              v: "1.2M views · 92 hook score",
            },
            {
              t: "He knocked. Nobody was there.",
              v: "892k views · 88 hook score",
            },
            {
              t: "The lost city beneath the Sahara.",
              v: "412k views · 85 hook score",
            },
          ].map((h, i) => (
            <div
              key={i}
              className="rounded-xl border border-border/70 bg-card/40 p-4"
            >
              <p className="text-foreground/90">&quot;{h.t}&quot;</p>
              <p className="text-xs text-muted-foreground mt-2">{h.v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


