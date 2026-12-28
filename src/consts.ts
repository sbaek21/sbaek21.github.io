import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Sunwoo Baek",
  EMAIL: "jasmine4081@gmail.com",
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 4,
};

export const HOME: Metadata = {
  TITLE: "Sunwoo Baek",
  DESCRIPTION:
    "Software engineer interested in applied AI and backend engineering: LLM agents, search and retrieval, and the systems behind them.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I have done.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "A collection of my projects, with links to repositories and demos.",
};

export const SOCIALS: Socials = [
  { NAME: "github", HREF: "https://github.com/sbaek21" },
  { NAME: "linkedin", HREF: "https://www.linkedin.com/in/sunwoo-baek/" },
];
