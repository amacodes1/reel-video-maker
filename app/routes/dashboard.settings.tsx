"use client";
import { Button } from "@/components/ui/button";

const sections = [
  {
    title: "Profile",
    fields: [
      ["Full name", "Mira Chen"],
      ["Email", "mira@reel.ai"],
      ["Username", "@mirachen"],
    ],
  },
  {
    title: "Workspace",
    fields: [
      ["Workspace name", "Reel Studio"],
      ["Default niche", "Finance"],
      ["Time zone", "America/New_York"],
    ],
  },
  {
    title: "Notifications",
    fields: [
      ["Render finished", "On"],
      ["AI suggestions", "On"],
      ["Weekly report", "Off"],
    ],
  },
];

export default function Settings() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-gradient">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your profile, workspace and preferences.
        </p>
      </div>
      {sections.map((s) => (
        <div
          key={s.title}
          className="rounded-2xl border border-border bg-gradient-surface p-6 shadow-card"
        >
          <h2 className="font-display text-base font-semibold mb-4">
            {s.title}
          </h2>
          <div className="space-y-3">
            {s.fields.map(([l, v]) => (
              <div key={l}>
                <label className="text-xs font-medium text-muted-foreground">
                  {l}
                </label>
                <input
                  title="enter changes"
                  defaultValue={v}
                  className="mt-1.5 w-full h-10 rounded-lg bg-input/60 border border-border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
                />
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-end">
            <Button className="bg-gradient-primary hover:opacity-90 shadow-glow-sm">
              Save changes
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
