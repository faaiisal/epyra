export interface TeamMember {
  id: string;
  /** Placeholder label until real team data is supplied. */
  name: string;
  /** Placeholder role until real team data is supplied. */
  role: string;
  /** Deterministic TeamPortrait variant seed (0–13). */
  portrait: number;
}

/**
 * Placeholder team entries — generic labels only, no invented identities.
 * Replace name/role (and optionally portrait seeds) with real team data.
 */
export const TEAM_MEMBERS: TeamMember[] = Array.from({ length: 14 }, (_, i) => ({
  id: `member-${String(i + 1).padStart(2, "0")}`,
  name: `Team Member ${String(i + 1).padStart(2, "0")}`,
  role: "Team role",
  portrait: i,
}));
