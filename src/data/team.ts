export interface TeamMemberSocial {
  label: string;
  href: string;
}

export interface TeamMember {
  id: string;
  name: string;
  /** Job title. TODO: replace placeholders with real designations. */
  designation: string;
  /** Team/role category, e.g. "Design" or "Engineering" (optional). */
  teamRole?: string;
  /** Self-hosted portrait under public/assets/team/. */
  photo: string;
  photoAlt: string;
  socials?: TeamMemberSocial[];
}

/**
 * Real team photos from public/assets/team/.
 * Destinations/designations are placeholders until confirmed —
 * add members here and the grid reflows to 3 / 4 / 3 automatically at 10.
 */
export const TEAM_MEMBERS: TeamMember[] = [
    {
    id: "zafree",
    name: "Foysal Zafree",
    designation: "Product Designer",
    photo: "/assets/team/zafree.png",
    photoAlt: "Portrait of zafree",
  },
  {
    id: "faisal",
    name: "Faisal Ahmed",
    designation: "Full Stack Developer",
    photo: "/assets/team/Faisal.png",
    photoAlt: "Portrait of Faisal",
  },
    {
    id: "tusher",
    name: "Kaiser Ahmed Tushar",
    designation: "Software Engineer",
    photo: "/assets/team/Tusher.png",
    photoAlt: "Portrait of Tusher",
  },
  {
    id: "monir",
    name: "Md Monir Hossain",
    designation: "Senior WordPress Developer",
    photo: "/assets/team/monir.png",
    photoAlt: "Portrait of Nabil",
  },
  {
    id: "rahad",
    name: "Muhammad Rahad",
    designation: "Visualizer | Motion Graphics Designer",
    photo: "/assets/team/rahad.png",
    photoAlt: "Portrait of Rahad",
  },
  {
    id: "robin",
    name: "Shiblle Saik",
    designation: "Software Engineer  QA",
    photo: "/assets/team/Robin.png",
    photoAlt: "Portrait of Robin",
  },

];
