export interface Stat {
  id: string;
  prefix?: string;
  /** Animated target value. */
  value: number;
  suffix?: string;
  label: string;
}

export const STATS: Stat[] = [
  { id: "funding", prefix: "৳ ", value: 1, suffix: "M+", label: "Client funding supported" },
  { id: "users", value: 1000, suffix: "+", label: "End users reached" },
  { id: "projects", value: 10, suffix: "+", label: "Projects delivered" },
  { id: "senior", value: 100, suffix: "%", label: "Senior specialists on every engagement" },
];
