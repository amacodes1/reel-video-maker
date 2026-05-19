export type Project = {
  id: string;
  title: string;
  niche: string;
  status: "draft" | "rendering" | "completed" | "scheduled" | "failed";
  thumbnail: string;
  duration: string;
  views: number;
  createdAt: string;
  progress?: number;
};

export const projects: Project[] = [
  {
    id: "p1",
    title: "5 Crypto Mistakes That Cost Millions",
    niche: "Finance",
    status: "completed",
    thumbnail: "linear-gradient(135deg,#7c3aed,#2563eb)",
    duration: "0:47",
    views: 124800,
    createdAt: "2025-05-10",
  },
  {
    id: "p2",
    title: "The Lost City Beneath the Sahara",
    niche: "History",
    status: "rendering",
    thumbnail: "linear-gradient(135deg,#f59e0b,#dc2626)",
    duration: "1:12",
    views: 0,
    createdAt: "2025-05-12",
    progress: 64,
  },
  {
    id: "p3",
    title: "He Knocked. Nobody Was There.",
    niche: "Horror",
    status: "completed",
    thumbnail: "linear-gradient(135deg,#1e293b,#7f1d1d)",
    duration: "0:58",
    views: 892100,
    createdAt: "2025-05-08",
  },
  {
    id: "p4",
    title: "Discipline Beats Motivation",
    niche: "Motivation",
    status: "scheduled",
    thumbnail: "linear-gradient(135deg,#10b981,#0ea5e9)",
    duration: "0:39",
    views: 0,
    createdAt: "2025-05-11",
  },
  {
    id: "p5",
    title: "Anime Villains Who Were Right",
    niche: "Anime",
    status: "draft",
    thumbnail: "linear-gradient(135deg,#ec4899,#8b5cf6)",
    duration: "1:04",
    views: 0,
    createdAt: "2025-05-13",
  },
  {
    id: "p6",
    title: "Inside a $50M Penthouse",
    niche: "Luxury",
    status: "completed",
    thumbnail: "linear-gradient(135deg,#fbbf24,#1f2937)",
    duration: "0:52",
    views: 312400,
    createdAt: "2025-05-06",
  },
];

export const niches = [
  "Horror",
  "Finance",
  "Motivation",
  "Anime",
  "History",
  "Luxury",
  "Bible Stories",
  "Conspiracy",
];

export const voices = [
  {
    id: "v1",
    name: "Atlas",
    language: "English (US)",
    tone: "Cinematic",
    gender: "M",
    color: "from-violet-500 to-blue-500",
  },
  {
    id: "v2",
    name: "Nova",
    language: "English (UK)",
    tone: "Warm",
    gender: "F",
    color: "from-pink-500 to-rose-500",
  },
  {
    id: "v3",
    name: "Kai",
    language: "English (US)",
    tone: "Mysterious",
    gender: "M",
    color: "from-slate-700 to-violet-600",
  },
  {
    id: "v4",
    name: "Luna",
    language: "Spanish",
    tone: "Whisper",
    gender: "F",
    color: "from-amber-400 to-pink-600",
  },
  {
    id: "v5",
    name: "Echo",
    language: "English (AU)",
    tone: "Energetic",
    gender: "M",
    color: "from-emerald-400 to-cyan-500",
  },
  {
    id: "v6",
    name: "Sage",
    language: "English (US)",
    tone: "Documentary",
    gender: "F",
    color: "from-orange-400 to-red-500",
  },
];

export const templates = Array.from({ length: 12 }).map((_, i) => ({
  id: `t${i + 1}`,
  title: [
    "Midnight Mystery",
    "Money Mindset",
    "Hyper Motivation",
    "Anime Edge",
    "Lost Civilizations",
    "Luxury Lifestyle",
    "Whispered Horror",
    "Crypto Pulse",
    "Stoic Hour",
    "Shōnen Recap",
    "Hidden History",
    "Black Card Life",
  ][i],
  category: [
    "Horror",
    "Finance",
    "Motivation",
    "Anime",
    "History",
    "Luxury",
    "Horror",
    "Finance",
    "Motivation",
    "Anime",
    "History",
    "Luxury",
  ][i],
  uses: 1200 + Math.floor(Math.random() * 24000),
  creator: [
    "@reelstudio",
    "@flowmedia",
    "@mindlab",
    "@otakulab",
    "@chronoscope",
    "@goldroom",
    "@spectra",
    "@coinwave",
    "@stoicco",
    "@arcanime",
    "@vaultpast",
    "@noirgold",
  ][i],
  gradient: [
    "linear-gradient(135deg,#0f172a,#7f1d1d)",
    "linear-gradient(135deg,#7c3aed,#2563eb)",
    "linear-gradient(135deg,#10b981,#0ea5e9)",
    "linear-gradient(135deg,#ec4899,#8b5cf6)",
    "linear-gradient(135deg,#f59e0b,#dc2626)",
    "linear-gradient(135deg,#fbbf24,#1f2937)",
    "linear-gradient(135deg,#1e1b4b,#831843)",
    "linear-gradient(135deg,#06b6d4,#7c3aed)",
    "linear-gradient(135deg,#0ea5e9,#1e293b)",
    "linear-gradient(135deg,#f472b6,#6d28d9)",
    "linear-gradient(135deg,#ca8a04,#1e293b)",
    "linear-gradient(135deg,#facc15,#0f172a)",
  ][i],
}));

export const analyticsData = Array.from({ length: 14 }).map((_, i) => ({
  day: `D${i + 1}`,
  views: 1000 + Math.round(Math.random() * 9000) + i * 400,
  watch: 60 + Math.round(Math.random() * 30),
  ctr: 4 + Math.random() * 6,
}));

export const renderQueue = [
  {
    id: "r1",
    title: "5 Crypto Mistakes",
    status: "processing",
    progress: 78,
    eta: "1m 12s",
    thumbnail: "linear-gradient(135deg,#7c3aed,#2563eb)",
  },
  {
    id: "r2",
    title: "Lost City Beneath Sahara",
    status: "processing",
    progress: 34,
    eta: "3m 04s",
    thumbnail: "linear-gradient(135deg,#f59e0b,#dc2626)",
  },
  {
    id: "r3",
    title: "Anime Villains Who Were Right",
    status: "queued",
    progress: 0,
    eta: "—",
    thumbnail: "linear-gradient(135deg,#ec4899,#8b5cf6)",
  },
  {
    id: "r4",
    title: "Discipline Beats Motivation",
    status: "completed",
    progress: 100,
    eta: "Done",
    thumbnail: "linear-gradient(135deg,#10b981,#0ea5e9)",
  },
  {
    id: "r5",
    title: "Inside a $50M Penthouse",
    status: "completed",
    progress: 100,
    eta: "Done",
    thumbnail: "linear-gradient(135deg,#fbbf24,#1f2937)",
  },
  {
    id: "r6",
    title: "Stoic Morning Routine",
    status: "failed",
    progress: 12,
    eta: "Retry",
    thumbnail: "linear-gradient(135deg,#0ea5e9,#1e293b)",
  },
];

export const team = [
  {
    id: "u1",
    name: "Mira Chen",
    role: "Owner",
    email: "mira@reel.ai",
    initials: "MC",
    color: "from-violet-500 to-blue-500",
  },
  {
    id: "u2",
    name: "Adrian Park",
    role: "Editor",
    email: "adrian@reel.ai",
    initials: "AP",
    color: "from-emerald-500 to-cyan-500",
  },
  {
    id: "u3",
    name: "Sasha Volkov",
    role: "Writer",
    email: "sasha@reel.ai",
    initials: "SV",
    color: "from-pink-500 to-rose-500",
  },
  {
    id: "u4",
    name: "Theo Reyes",
    role: "Viewer",
    email: "theo@reel.ai",
    initials: "TR",
    color: "from-amber-500 to-red-500",
  },
];

export const notifications = [
  {
    id: "n1",
    title: "Render finished",
    body: "‘5 Crypto Mistakes’ is ready to publish.",
    time: "2m ago",
    unread: true,
  },
  {
    id: "n2",
    title: "AI suggestion",
    body: "Try a stronger hook for ‘Lost City Beneath Sahara’.",
    time: "1h ago",
    unread: true,
  },
  {
    id: "n3",
    title: "Scheduled post live",
    body: "‘Discipline Beats Motivation’ posted to TikTok.",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "n4",
    title: "Plan upgrade",
    body: "You used 80% of render credits this month.",
    time: "2d ago",
    unread: false,
  },
];
