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
  /** Zoom (>1) to normalise subject distance across mixed source photos. */
  photoScale?: number;
  /** Focal point for object-position, e.g. "50% 15%". */
  photoPosition?: string;
  socials?: TeamMemberSocial[];
}

/**
 * Real team photos from public/assets/team/.
 * Destinations/designations are placeholders until confirmed —
 * add members here and the grid reflows to 3 / 4 / 3 automatically at 10.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "shoykat",
    name: "Md. Shorawordi Khan",
    designation: "Chief Executive Officer",
    photo: "/assets/team/shoykat.png",
    photoAlt: "Portrait of shoykat",
    photoScale: 1,
    photoPosition: "50% 6%",
  },
  {
    id: "munna",
    name: "Mamunur Rashid",
    designation: "Chief Marketing Officer",
    photo: "/assets/team/mrm.png",
    photoAlt: "Portrait of munna",
    photoScale: 1.5,
    photoPosition: "50% 8%",
  },
  {
    id: "tushar",
    name: "Kaiser Ahmed Tushar",
    designation: "Chief Technical Officer",
    photo: "/assets/team/Tushar.png",
    photoAlt: "Portrait of Tushar",
    photoScale: 2.7,
    photoPosition: "50% 14%",
  },
  {
    id: "faisal",
    name: "Faisal Ahmed",
    designation: "Frontend Team Lead",
    photo: "/assets/team/Faisal.png",
    photoAlt: "Portrait of Faisal",
    photoScale: 1,
    photoPosition: "50% 6%",
  },
  {
    id: "monir",
    name: "Md Monir Hossain",
    designation: "Backend Team Lead",
    photo: "/assets/team/monir.png",
    photoAlt: "Portrait of Monir",
    photoScale: 2,
    photoPosition: "50% 14%",
  },
  {
    id: "rahad",
    name: "Muhammad Rahad",
    designation: "Creative Team Lead",
    photo: "/assets/team/rahad.png",
    photoAlt: "Portrait of Rahad",
    photoScale: 1,
    photoPosition: "50% 6%",
  },
  {
    id: "ismail",
    name: "MD. Ismail Hosen",
    designation: "Mobile App Development Lead",
    photo: "/assets/team/ismail.png",
    photoAlt: "Portrait of ismail",
    photoScale: 1.5,
    photoPosition: "44% 20%",
  },
  {
    id: "sadik",
    name: "Md. Shiblee Sadik",
    designation: "SQA Automation Lead",
    photo: "/assets/team/sadik.png",
    photoAlt: "Portrait of sadik",
    photoScale: 1.2,
    photoPosition: "50% 16%",
  },
  {
    id: "saiful",
    name: "MD. SAIFUL ISLAM",
    designation: "DevOps Team Lead",
    photo: "/assets/team/saif.png",
    photoAlt: "Portrait of saiful",
    photoScale: 1.05,
    photoPosition: "50% 10%",
  },

];
