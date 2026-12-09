import type { KeyboardEvent } from "react";
import { resumeDocument } from "./DocumentPreview";

type Link = { label: string; href: string; newTab?: boolean };

export const primaryNavigation: Link[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Expertise", href: "/expertise" },
  { label: "Achievements", href: "/achievements" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export type MoreIcon = "lab" | "writing" | "certificate" | "resume";

export const moreNavigation: (Link & { icon: MoreIcon })[] = [
  { label: "Aether Lab", href: "/aether-lab", icon: "lab" },
  { label: "Writing", href: "/insights", icon: "writing" },
  { label: "Certificates", href: "/achievements#certificates", icon: "certificate" },
  { label: "Résumé", href: resumeDocument.url, icon: "resume", newTab: true },
];

export const mobileNavigation: Link[] = [
  ...primaryNavigation,
  { label: "Journey", href: "/journey" },
  { label: "Tools", href: "/tools" },
  { label: "Services", href: "/services" },
  ...moreNavigation,
];

export function navigationKey(path: string, hash: string) {
  if (path.startsWith("/work/")) return "/work";
  if (path === "/achievements" && hash === "#certificates") return path + hash;
  return path;
}

export function keepMenuFocus(event: KeyboardEvent<HTMLElement>) {
  if (event.key !== "Tab") return;
  const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)");
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (!first || !last || document.activeElement !== (event.shiftKey ? first : last)) return;
  event.preventDefault();
  (event.shiftKey ? last : first).focus();
}
