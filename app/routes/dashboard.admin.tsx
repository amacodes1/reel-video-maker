"use client";
import { Users, Cpu, AlertTriangle, Activity } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { analyticsData } from "@/lib/mock-data";

export default function Admin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-gradient">Admin</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Internal control center · ops view
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active users"
          value="184k"
          delta="+8.2%"
          icon={<Users className="h-4 w-4" />}
        />
        <StatCard
          label="Renders / hr"
          value="12,480"
          delta="+18%"
          icon={<Cpu className="h-4 w-4" />}
          accent="bg-accent/40"
        />
        <StatCard
          label="API calls"
          value="3.4M"
          delta="+22%"
          icon={<Activity className="h-4 w-4" />}
          accent="bg-success/40"
        />
        <StatCard
          label="Abuse reports"
          value="14"
          delta="-3 vs last wk"
          icon={<AlertTriangle className="h-4 w-4" />}
          accent="bg-destructive/40"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <h2 className="font-display font-semibold mb-4">Render farm load</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={analyticsData}>
                <CartesianGrid stroke="oklch(1 0 0 / 0.06)" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="oklch(0.65 0.02 270)"
                  fontSize={11}
                />
                <YAxis stroke="oklch(0.65 0.02 270)" fontSize={11} />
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
                  stroke="oklch(0.6 0.22 250)"
                  fill="oklch(0.6 0.22 250 / 0.3)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <h2 className="font-display font-semibold mb-4">Infra health</h2>
          <ul className="space-y-3 text-sm">
            {[
              { l: "API gateway", s: "operational" },
              { l: "GPU cluster A", s: "operational" },
              { l: "GPU cluster B", s: "degraded" },
              { l: "CDN", s: "operational" },
              { l: "Postgres primary", s: "operational" },
            ].map((s) => (
              <li key={s.l} className="flex items-center justify-between">
                <span>{s.l}</span>
                <span
                  className={`text-xs ${s.s === "operational" ? "text-success" : "text-warning"}`}
                >
                  ● {s.s}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-gradient-surface overflow-hidden shadow-card">
        <table className="w-full text-sm">
          <thead className="bg-card/40 text-xs uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="text-left px-5 py-3">User</th>
              <th className="text-left">Plan</th>
              <th className="text-left">Renders</th>
              <th className="text-left">Status</th>
              <th className="px-5"></th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Mira Chen", "Creator", "62", "active"],
              ["Adrian Park", "Pro", "240", "active"],
              ["Sasha Volkov", "Free", "4", "limited"],
              ["Theo Reyes", "Agency", "1,210", "active"],
              ["Kai Lin", "Creator", "18", "suspended"],
            ].map((r, i) => (
              <tr key={i} className="border-t border-border/60">
                <td className="px-5 py-3 font-medium">{r[0]}</td>
                <td>
                  <span className="px-2 py-0.5 rounded-full bg-secondary text-xs">
                    {r[1]}
                  </span>
                </td>
                <td>{r[2]}</td>
                <td>
                  <span
                    className={`text-xs ${r[3] === "active" ? "text-success" : r[3] === "suspended" ? "text-destructive" : "text-warning"}`}
                  >
                    ● {r[3]}
                  </span>
                </td>
                <td className="px-5 text-right text-xs text-muted-foreground hover:text-foreground cursor-pointer">
                  Manage
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


