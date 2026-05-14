"use client";

import Link from "next/link";
import { Play, MoreHorizontal, Filter, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { selectProjects } from "@/store/app-slice";
import { useAppSelector } from "@/store/hooks";

const statusColor: Record<string, string> = {
  completed: "bg-success/20 text-success",
  rendering: "bg-primary/20 text-primary",
  scheduled: "bg-accent/20 text-accent",
  draft: "bg-muted text-muted-foreground",
  failed: "bg-destructive/20 text-destructive",
};

export default function ProjectsPage() {
  const projects = useAppSelector(selectProjects);
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-gradient">
            Projects
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {projects.length} videos in your studio
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-secondary/40 border-border">
            <Filter className="h-4 w-4 mr-1.5" /> Filter
          </Button>
          <Link href="/dashboard/create">
            <Button className="bg-gradient-primary hover:opacity-90 shadow-glow-sm">
              <Plus className="h-4 w-4 mr-1.5" /> New
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {projects.map((p) => (
          <div
            key={p.id}
            className="group rounded-2xl border border-border bg-gradient-surface overflow-hidden shadow-card hover:border-primary/40 transition"
          >
            <div
              className="aspect-[9/16] relative"
              style={{ background: p.thumbnail }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 flex gap-1.5">
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${statusColor[p.status]}`}
                >
                  {p.status}
                </span>
              </div>
              <div className="absolute top-3 right-3 h-7 w-7 rounded-md bg-black/40 backdrop-blur grid place-items-center cursor-pointer">
                <MoreHorizontal className="h-3.5 w-3.5 text-white" />
              </div>
              {p.status === "rendering" && (
                <div className="absolute bottom-0 inset-x-0 h-1 bg-black/40">
                  <div
                    className="h-full bg-gradient-primary"
                    style={{ width: `${p.progress}%` }}
                  />
                </div>
              )}
              <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition">
                <div className="h-12 w-12 rounded-full bg-white/15 backdrop-blur grid place-items-center">
                  <Play className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="font-medium truncate">{p.title}</p>
              <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {p.niche} · {p.duration}
                </span>
                <span>{p.views.toLocaleString()} views</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}



