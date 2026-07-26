import { Skill } from "@/types";

/**
 * ============================================================
 *  SKILLS
 * ------------------------------------------------------------
 *  ✏️  EDIT THIS FILE to add, remove, or reorder skills.
 *
 *  `category` controls which column a skill appears in on the
 *  Skills section:
 *    - "software" → left column ("Software proficiency")
 *    - "focus"    → right column ("Design priorities")
 *
 *  To add a new skill, copy an existing object below and edit
 *  the fields. Order in this array = display order.
 * ============================================================
 */
export const skills: Skill[] = [
  {
    name: "AutoCAD",
    category: "software",
    description: "Technical drafting & construction documentation",
  },
  {
    name: "Revit Architecture",
    category: "software",
    description: "3D modeling, documentation & team coordination",
  },
  {
    name: "Lumion",
    category: "software",
    description: "Real-time rendering & client visualization",
  },
  {
    name: "Navisworks Manage",
    category: "software",
    description: "Model coordination & clash detection",
  },
  {
    name: "Interior Design",
    category: "software",
    description: "Space planning & finishes",
  },
  {
    name: "Sustainable Design",
    category: "focus",
    description: "Passive daylighting, low-impact materials, renewable systems",
  },
  {
    name: "Modern Construction Technology",
    category: "focus",
    description: "Buildable details grounded in current methods",
  },
  {
    name: "Structural & MEP Coordination",
    category: "focus",
    description: "HVAC-aware planning from early design",
  },
  {
    name: "Full Project Documentation",
    category: "focus",
    description: "Concept through construction-ready drawing sets",
  },
];
