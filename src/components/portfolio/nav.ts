import { CBT } from "@/lib/content";

export type NavItem = { id: string; label: string };
export type NavGroup = { label: string; items: NavItem[] };

const all: NavGroup[] = [
  { label: "Home", items: [{ id: "home", label: "Home" }] },
  { label: "About", items: [{ id: "about", label: "About Me" }, { id: "education", label: "Education" }, { id: "skills", label: "Skills" }] },
  {
    label: "Career",
    items: [
      { id: "goals", label: "Career Goals" },
      { id: "internships", label: "Professional experience" },
      { id: "certifications", label: "Certifications" },
    ],
  },
  {
    label: "Academics",
    items: [
      { id: "projects", label: "Applied Learning" },
      { id: "learning-team", label: "Learning Team" },
      ...(CBT.show ? [{ id: "cbt", label: "CBT — Current Business Trends" }] : []),
    ],
  },
  {
    label: "Beyond",
    items: [
      { id: "beyond-classroom", label: "Events" },
      { id: "reflections", label: "Reflections" },
      { id: "hobbies", label: "Hobbies" },
    ],
  },
  { label: "Contact", items: [{ id: "contact", label: "Contact" }] },
];

export const NAV_GROUPS = all;
export const NAV_ITEMS = all.flatMap((g) => g.items);
