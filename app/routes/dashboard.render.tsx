"use client";
import React from "react";
import {
  RefreshCcw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { renderQueue } from "@/lib/mock-data";

const statusMap: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  processing: { icon: Loader2, color: "text-primary", label: "Processing" },
  queued: { icon: Clock, color: "text-muted-foreground", label: "Queued" },
  completed: { icon: CheckCircle2, color: "text-success", label: "Completed" },
  failed: { icon: AlertCircle, color: "text-destructive", label: "Failed" },
};

export default function RenderQueuePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-gradient">
          Render queue
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Live status across the cloud render farm.
        </p>
      </div>

      <div className="grid sm:grid-cols-4 gap-3">
        {[
          { l: "Processing", v: 2, c: "text-primary" },
          { l: "Queued", v: 1, c: "text-muted-foreground" },
          { l: "Completed today", v: 12, c: "text-success" },
          { l: "Failed", v: 1, c: "text-destructive" },
        ].map((s) => (
          <div
            key={s.l}
            className="rounded-2xl border border-border bg-gradient-surface p-4"
          >
            <p className="text-xs text-muted-foreground">{s.l}</p>
            <p className={`mt-1 font-display text-2xl font-bold ${s.c}`}>
              {s.v}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-gradient-surface overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-card/40 text-xs uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="text-left px-5 py-3">Project</th>
              <th className="text-left">Status</th>
              <th className="text-left">Progress</th>
              <th className="text-left">ETA</th>
              <th className="text-right px-5">Action</th>
            </tr>
          </thead>
          <tbody>
            {renderQueue.map((r) => {
              const S = statusMap[r.status];
              return (
                <tr key={r.id} className="border-t border-border/60">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="h-12 w-9 rounded-md"
                        style={{ background: r.thumbnail }}
                      />
                      <span className="font-medium">{r.title}</span>
                    </div>
                  </td>
                  <td>
                    <div
                      className={`inline-flex items-center gap-1.5 ${S.color}`}
                    >
                      <S.icon
                        className={`h-3.5 w-3.5 ${r.status === "processing" ? "animate-spin" : ""}`}
                      />{" "}
                      {S.label}
                    </div>
                  </td>
                  <td className="pr-5">
                    <div className="w-40 h-1.5 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full ${r.status === "failed" ? "bg-destructive" : "bg-gradient-primary"}`}
                        style={{ width: `${r.progress}%` }}
                      />
                    </div>
                  </td>
                  <td className="text-xs text-muted-foreground">{r.eta}</td>
                  <td className="px-5 text-right">
                    {r.status === "failed" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-secondary/40 border-border"
                      >
                        <RefreshCcw className="h-3 w-3 mr-1" /> Retry
                      </Button>
                    ) : r.status === "completed" ? (
                      <Button
                        size="sm"
                        className="bg-gradient-primary hover:opacity-90 shadow-glow-sm"
                      >
                        Download
                      </Button>
                    ) : (
                      <Button size="sm" variant="ghost">
                        Cancel
                      </Button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}


