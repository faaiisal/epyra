export interface Stat {
  id: string;
  prefix?: string;
  /** Animated target value. */
  value: number;
  suffix?: string;
  label: string;
}

export const STATS: Stat[] = [
  { id: "funding", prefix: "$", value: 25, suffix: "M+", label: "Client funding supported" },
  { id: "users", value: 3, suffix: "M+", label: "End users reached" },
  { id: "projects", value: 85, suffix: "+", label: "Projects delivered" },
  { id: "senior", value: 100, suffix: "%", label: "Senior specialists on every engagement" },
];
