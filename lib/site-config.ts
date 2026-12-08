import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { FileTextIcon } from "lucide-react";
import type { NavItem, SocialLink } from "@/lib/types";

export const siteConfig = {
  name: "Ömer Akdeniz",
  initials: "ÖA",
  role: "Laatstejaarsstudent Graduaat Programmeren",
  location: "Lier, België",
  tagline:
    "Afstuderend programmeur aan AP Hogeschool en op zoek naar werk. Ik bouw graag digitale oplossingen die duidelijk en gebruiksvriendelijk zijn.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim(),
  profileImage: "/images/personal_picture.jpeg",
  profileImageAlt: "Profielfoto van Ömer Akdeniz",
  links: {
    linkedin: "https://www.linkedin.com/in/%C3%B6mer-akdeniz/",
    github: "https://github.com/omerakdz",
    CV: "/files/CV_Akdeniz_Omer_2026.pdf",
  },
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Over mij", href: "/about" },
  { label: "Projecten", href: "/projects" },
  { label: "vrijwilligerswerk", href: "/lesverslagen" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: LinkedinIcon },
  { label: "GitHub", href: siteConfig.links.github, icon: GithubIcon },
  { label: "CV", href: siteConfig.links.CV, icon: FileTextIcon },
];
