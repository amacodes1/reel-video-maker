"use client";
import { Plus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { team } from "@/lib/mock-data";

const activity = [
  {
    who: "Adrian Park",
    what: "edited ‘5 Crypto Mistakes’ timeline",
    when: "2m ago",
  },
  { who: "Sasha Volkov", what: "rewrote hook for ‘Lost City’", when: "1h ago" },
  {
    who: "Mira Chen",
    what: "scheduled ‘Discipline Beats Motivation’",
    when: "3h ago",
  },
  {
    who: "Theo Reyes",
    what: "left a comment on ‘Anime villains’",
    when: "yesterday",
  },
];

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-gradient">
            Team
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Collaborate on every reel.
          </p>
        </div>
        <Button className="bg-gradient-primary hover:opacity-90 shadow-glow-sm">
          <Plus className="h-4 w-4 mr-1.5" /> Invite member
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-gradient-surface overflow-hidden shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-card/40 text-xs uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="text-left px-5 py-3">Member</th>
                <th className="text-left">Role</th>
                <th className="text-left">Email</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {team.map((m) => (
                <tr key={m.id} className="border-t border-border/60">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-9 w-9 rounded-full bg-linear-to-br ${m.color} grid place-items-center text-xs font-semibold`}
                      >
                        {m.initials}
                      </div>
                      <span className="font-medium">{m.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="px-2 py-0.5 rounded-full bg-secondary text-xs">
                      {m.role}
                    </span>
                  </td>
                  <td className="text-muted-foreground">{m.email}</td>
                  <td className="px-5 text-right">
                    <button title="more" className="text-muted-foreground hover:text-foreground">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card">
          <h2 className="font-display text-base font-semibold mb-4">
            Activity
          </h2>
          <ul className="space-y-3 text-sm">
            {activity.map((a, i) => (
              <li key={i} className="flex gap-3">
                <div className="h-2 w-2 mt-1.5 rounded-full bg-primary shadow-glow-sm" />
                <div>
                  <p>
                    <span className="font-medium">{a.who}</span>{" "}
                    <span className="text-muted-foreground">{a.what}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{a.when}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}


