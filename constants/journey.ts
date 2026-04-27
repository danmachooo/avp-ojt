export interface JourneyItem {
  date: string;
  title: string;
  description: string;
  image?: string;
}

export const journeyItems: JourneyItem[] = [
  {
    date: "February 4",
    title: "Our First Day",
    description:
      "We arrived at Microgenesis Business System with a mix of excitement and nerves. Welcomed by the DISD team, we took our first steps into the professional world — unknown territory, but full of promise.",
    image: "/images/journey/day1.jpg",
  },
  {
    date: "February — Week 2",
    title: "Finding Our Footing",
    description:
      "We immersed ourselves in the company culture, learning the team's workflows, communication norms, and the pace of real-world software development. Every question we asked opened a new door.",
    image: "/images/journey/coding_interns3.jpg",
  },
  {
    date: "February — Week 3",
    title: "Understanding the Systems",
    description:
      "We began exploring the existing codebase and internal systems. What seemed complex at first slowly started making sense as we traced logic, read documentation, and asked the right questions.",
    image: "/images/journey/coding_ian_paul_tristan3.jpg",
  },
  {
    date: "March",
    title: "Hands On Real Projects",
    description:
      "We were trusted with contributions to live company systems — MGEN Central Hub, its mobile counterpart, and BTr HCM. Writing code that would actually be used by real people was a turning point for all of us.",
    image: "/images/journey/coding_paul.jpg",
  },
  {
    date: "March — Mid",
    title: "Learning from Mentors",
    description:
      "Our supervisors and mentors guided us not just technically, but professionally. They modeled how to approach problems methodically, communicate progress clearly, and collaborate without friction.",
    image: "/images/journey/meeting_with_sir_chris.jpg",
  },
  {
    date: "April — Early",
    title: "Sharpening Our Skills",
    description:
      "With each sprint, our technical capabilities deepened. We became faster, more confident in debugging, more deliberate in how we designed features, and more aware of the craft behind good software.",
    image: "/images/journey/meeting_with_sir_raffy3.jpg",
  },
  {
    date: "April — Mid",
    title: "Building Confidence",
    description:
      "We stopped waiting to be told what to do and started owning our tasks. We spoke up in discussions, proposed solutions, and contributed to decisions. The gap between student and professional started to close.",
    image: "/images/journey/sophos.jpg",
  },
  {
    date: "April 29",
    title: "The End of the Beginning",
    description:
      "Our OJT journey reached its final chapter. We leave Microgenesis not just with technical skills, but with professional character — shaped by three months of real work, real challenges, and real growth.",
    image: "/images/journey/gala.jpg",
  },
];
