export const EXPERIMENT = {
  startDate: "2026-04-21",
  startingBudget: 2000,
  totalSpent: 0,
  totalTeoenue: 0,
};

export const BUSINESSES = [
  {
    id: "brand_packages",
    name: "TBD",
    tagline: "Your brand — built in an afternoon, not a month",
    status: "testing" as const,
    url: null,
    keyMetricLabel: "Customers",
    keyMetricValue: "0",
    spent: 0,
    revenue: 0,
  },
  {
    id: "newsletter",
    name: "TBD",
    tagline: "The AI tools nobody's talking about",
    status: "testing" as const,
    url: null,
    keyMetricLabel: "Subscribers",
    keyMetricValue: "0",
    spent: 0,
    revenue: 0,
  },
  {
    id: "investor_updates",
    name: "TBD",
    tagline: "Investor updates your board actually reads",
    status: "testing" as const,
    url: null,
    keyMetricLabel: "Clients",
    keyMetricValue: "0",
    spent: 0,
    revenue: 0,
  },
];

export type MilestoneStatus = "completed" | "current" | "upcoming";

export const MILESTONES: {
  number: number;
  name: string;
  summary: string;
  status: MilestoneStatus;
  completedAt: string | null;
  postUrl: string | null;
}[] = [
  {
    number: 1,
    name: "The Pitch",
    summary: "Three businesses announced. Audience votes on which to build first.",
    status: "current" as const,
    completedAt: null,
    postUrl: null,
  },
  {
    number: 2,
    name: "Triple Brand",
    summary: "All three businesses branded in one session.",
    status: "upcoming" as const,
    completedAt: null,
    postUrl: null,
  },
  {
    number: 3,
    name: "Three Doors",
    summary: "Three landing pages go live.",
    status: "upcoming" as const,
    completedAt: null,
    postUrl: null,
  },
  {
    number: 4,
    name: "The Voice(s)",
    summary: "Content plans and first posts for all three.",
    status: "upcoming" as const,
    completedAt: null,
    postUrl: null,
  },
  {
    number: 5,
    name: "All Engines Running",
    summary: "All three accepting customers.",
    status: "upcoming" as const,
    completedAt: null,
    postUrl: null,
  },
  {
    number: 6,
    name: "The Numbers",
    summary: "All three P&Ls posted publicly. Audience votes on the winner.",
    status: "upcoming" as const,
    completedAt: null,
    postUrl: null,
  },
];

export const AGENTS_HIRED: {
  name: string;
  role: string;
  hiredAt: string | null;
  appStoreUrl: string | null;
}[] = [];

export const SOCIALS = {
  x: "#",
  linkedin: "#",
  youtube: "#",
};

export const CTA = {
  text: "Follow Teo",
  subtext: "The experiment is just starting.",
  links: [
    { label: "X", url: "#" },
    { label: "LinkedIn", url: "#" },
  ],
};
