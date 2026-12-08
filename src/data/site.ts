export type Player = {
  name: string;
  role: string;
  tag: string;
  feature?: boolean;
};

export type Principle = {
  title: string;
  body: string;
};

export type Stat = {
  value: string;
  suffix?: string;
  label: string;
};

export type MediaItem = {
  kind: string;
  title: string;
  date: string;
  href: string;
  variant: "a" | "b" | "c";
  tall?: boolean;
};

export type Social = {
  label: string;
  short: string;
  href: string;
};

export type SiteContent = {
  name: string;
  established: string;
  tagline: string;
  roster: Player[];
  principles: Principle[];
  stats: Stat[];
  media: MediaItem[];
  socials: Social[];
};

export const RANKS = [
  "Champion",
  "Grand Champion 1",
  "Grand Champion 2",
  "Grand Champion 3",
  "Supersonic Legend",
] as const;

export const ROLES = ["Player", "Sub / Flex", "Coach / Analyst", "Creator / Editor"] as const;

export const site: SiteContent = {
  name: "Audacity",
  established: "2023",
  tagline: "No ceiling. No excuses.",
  roster: [
    { name: "Vex", role: "Striker · Grand Champ 3", tag: "Captain", feature: true },
    { name: "Nyx", role: "Playmaker · Grand Champ 2", tag: "Midfield" },
    { name: "Kaze", role: "Defender · Grand Champ 2", tag: "Anchor" },
    { name: "Rook", role: "Head coach · Analyst", tag: "Coach" },
  ],
  principles: [
    {
      title: "Play forward",
      body: "Pressure wins games. We don't sit back, we don't play safe, and we don't blame the ping.",
    },
    {
      title: "Review everything",
      body: "Every scrim gets film. Every loss gets a lesson. Ego stays out of the review call.",
    },
    {
      title: "Build louder",
      body: "Clips, streams, edits, community nights. The team is bigger than the scoreboard.",
    },
  ],
  stats: [
    { value: "42", suffix: "+", label: "Scrims this season" },
    { value: "68", suffix: "%", label: "Series win rate" },
    { value: "1.9", suffix: "k", label: "Discord members" },
    { value: "∞", label: "Overtime tolerance" },
  ],
  media: [
    {
      kind: "YouTube · Montage",
      title: "Ceiling? Never heard of her.",
      date: "New upload",
      href: "#join",
      variant: "a",
      tall: true,
    },
    {
      kind: "Twitch · VOD",
      title: "Ranked grind: GC3 or bust",
      date: "Last stream",
      href: "#join",
      variant: "b",
    },
    {
      kind: "TikTok · Edit",
      title: "60 seconds of pure disrespect",
      date: "Trending",
      href: "#join",
      variant: "c",
    },
  ],
  socials: [
    { label: "X / Twitter", short: "X", href: "#" },
    { label: "Twitch", short: "TW", href: "#" },
    { label: "YouTube", short: "YT", href: "#" },
    { label: "TikTok", short: "TT", href: "#" },
  ],
};
