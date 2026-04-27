export interface TeamMember {
  name: string;
  role: string;
  contribution: string;
  photo: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "John Paul Mayordo",
    role: "Backend Developer",
    contribution:
      "Led the backend development of MGEN Central Hub, BTr HCM, and contributed to system architecture discussions.",
    photo: "/images/team/paul.jpg",
  },
  {
    name: "Ian Sandoval",
    role: "Full Stack Developer",
    contribution:
      "Worked across frontend for BTr HCM, delivering key module features from design to deployment.",
    photo: "/images/team/ian.jpg",
  },
  {
    name: "Tristan Montillana",
    role: "Frontend Developer",
    contribution:
      "Spearheaded the MGEN Central Hub Mobile App, bridging the gap between web and mobile experiences.",
    photo: "/images/team/tristan.jpg",
  },
];
