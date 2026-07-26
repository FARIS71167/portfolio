import { Profile } from "@/types";

/**
 * ============================================================
 *  PROFILE
 * ------------------------------------------------------------
 *  ✏️  EDIT THIS FILE to change your name, role, bio, and the
 *      "quick facts" grid shown in the About section.
 *
 *  To change your photo: replace the file at
 *  `/public/images/profile/headshot.jpg` with your own image
 *  (any filename works, just update `avatar` below to match).
 * ============================================================
 */
export const profile: Profile = {
  name: "Fares Al-Malki",
  role: "Architectural Designer",
  location: "Taif, Mecca Region, Saudi Arabia",
  tagline:
    "Architecture graduate accredited by the Saudi Council of Engineers — working across residential, healthcare, and community projects.",
  bio: "I'm an Architecture graduate from Taif University (2018–2024), accredited by the Saudi Council of Engineers. My work spans architectural design, BIM modeling, structural coordination, and project documentation, with particular interest in sustainable design and modern construction technology. I move comfortably between AutoCAD, Revit, and Lumion — carrying a project from concept sketch through to construction-ready documentation — and I'm looking to bring that range to a forward-thinking architectural practice.",

  /** Replace with your own photo at this path, or change the path. */
  avatar: "/images/profile/headshot.jpg",

  quickFacts: [
    { label: "Location", value: "Taif, Mecca Region, Saudi Arabia" },
    { label: "Education", value: "B.Arch, Taif University, 2018–2024" },
    { label: "Accreditation", value: "Saudi Council of Engineers" },
    { label: "Core tools", value: "AutoCAD · Revit · Lumion" },
  ],
};
