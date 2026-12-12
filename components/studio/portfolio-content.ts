import type { StaticImageData } from "next/image";
import vacationSaga from "@/public/images/portfolio/project-2/vacationsaga.png";
import vacationDestinations from "@/public/images/portfolio/project-2/vsp2.png";
import vacationApp from "@/public/images/portfolio/project-2/vsmobile.png";
import cordsCraft from "@/public/images/portfolio/project-3/cords-craft-creative.webp";

export type WorkStill = {
  src: StaticImageData;
  alt: string;
  position: string;
};

export type WorkProject = {
  id: string;
  title: string;
  description: string;
  services: readonly string[];
  tone: "lavender" | "coral";
  main: WorkStill;
  floating: WorkStill;
  floatingKind: "phone" | "product";
  support?: WorkStill;
};

export const workProjects: readonly WorkProject[] = [
  {
    id: "vacation-saga",
    title: "Vacation Saga",
    description: "A digital experience for discovering and booking exceptional stays.",
    services: ["Product Design", "Web Development", "Mobile App"],
    tone: "lavender",
    main: {
      src: vacationSaga,
      alt: "Vacation Saga website, with the destination headline and stay search over a coastal village.",
      position: "16% 34%",
    },
    floating: {
      src: vacationApp,
      alt: "Vacation Saga app, with countries and a property in Athens.",
      position: "center top",
    },
    floatingKind: "phone",
    support: {
      src: vacationDestinations,
      alt: "Vacation Saga destinations, with stays in Athens, Chania, Thessaloniki, Milan and Rome.",
      position: "center 38%",
    },
  },
  {
    id: "cords-craft",
    title: "Cords Craft",
    description: "A distinctive digital storefront for a modern accessories brand.",
    services: ["Brand Identity", "E-commerce", "Digital Experience"],
    tone: "coral",
    main: {
      src: cordsCraft,
      alt: "Cords Craft campaign, with the wordmark and two leather bags.",
      position: "center center",
    },
    floating: {
      src: cordsCraft,
      alt: "Two leather bags photographed in the Cords Craft campaign.",
      position: "84% 68%",
    },
    floatingKind: "product",
  },
];

export const workCta = {
  titleLead: "Your product,",
  titleTail: "next.",
  text: "Have an idea worth building? Let's turn it into something real.",
  action: "Design with us",
  href: "#contact",
} as const;

export const workPanelCount = workProjects.length + 1;
