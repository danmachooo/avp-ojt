export type GalleryCategory = "team" | "project" | "workplace";

export interface GalleryItem {
  type: GalleryCategory;
  title: string;
  src: string;
  caption: string;
}

export const galleryItems: GalleryItem[] = [
  {
    type: "team",
    title: "Team Photo",
    src: "/images/gallery/team1.jpg",
    caption: "The DISD OJT team — John Paul, Ian, and Tristan",
  },
  {
    type: "team",
    title: "First Day",
    src: "/images/gallery/team2.jpg",
    caption: "Our first day at Microgenesis",
  },
  {
    type: "project",
    title: "MGEN Central Hub",
    src: "/images/gallery/mgen_web.png",
    caption: "MGEN Central Hub landing page",
  },
  {
    type: "project",
    title: "BTr HCM",
    src: "/images/gallery/btr.png",
    caption: "BTr HCM landing page",
  },
  {
    type: "project",
    title: "Mobile App",
    src: "/images/gallery/mgen_mobile2.jpg",
    caption: "MGEN Central Hub mobile interface",
  },
  {
    type: "workplace",
    title: "The Office",
    src: "/images/gallery/coding_interns2.jpg",
    caption: "Our workspace at DISD",
  },
  {
    type: "workplace",
    title: "At Work",
    src: "/images/gallery/coding_tristan.jpg",
    caption: "Deep focus during development",
  },
  {
    type: "team",
    title: "Farewell",
    src: "/images/gallery/team3.jpg",
    caption: "Our final day — a journey completed",
  },
];
