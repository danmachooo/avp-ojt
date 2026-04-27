export interface Project {
  title: string;
  subtitle: string;
  description: string;
  screenshot: string;
  techStack: string[];
  contributions: string;
}

export const projects: Project[] = [
  {
    title: "MGEN Central Hub",
    subtitle: "Enterprise Integration Platform",
    description:
      "A one-stop internal platform where all of Microgenesis Business System's tools and services converge. Designed to streamline operations by giving employees a unified, role-aware workspace.",
    screenshot: "/images/projects/mgen_web.png",
    techStack: ["React", "Next.js", "Tailwind CSS", "REST API", "Django", "PostgreSQL"],
    contributions:
      "Contributed to dashboard UI components, role-based access views, and integration of multiple internal service modules.",
  },
  {
    title: "MGEN Central Hub Mobile",
    subtitle: "Mobile Companion Application",
    description:
      "The mobile version of MGEN Central Hub — bringing the same enterprise functionality to Android and iOS. Built for field and remote employees who need access on the go.",
    screenshot: "/images/projects/mgen_mobile2.jpg",
    techStack: ["VueJS", "Capacitor", "TypeScript"],
    contributions:
      "Developed core mobile screens, navigation structure, and mobile-specific UX adaptations from the web platform.",
  },
  {
    title: "BTr HCM",
    subtitle: "Human Capital Management System",
    description:
      "A full-scale Human Capital Management system built from scratch to replace a legacy SharePoint setup. Handles employee records, workflows, and HR operations for an external government partner.",
    screenshot: "/images/projects/btr.png",
    techStack: ["React", "NextJS", "Django", "Node.js", "PostgreSQL", "Tailwind CSS"],
    contributions:
      "Built and integrated key HR modules including employee management, leave tracking, and approval workflow systems.",
  },
];
