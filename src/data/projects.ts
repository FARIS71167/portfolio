import { Project, ConceptItem } from "@/types";

/**
 * ============================================================
 *  PROJECTS
 * ------------------------------------------------------------
 *  ✏️  EDIT THIS FILE to add, remove, or update case studies.
 *
 *  Each project is one object in the array below. To ADD a new
 *  project: copy an existing object (including the closing
 *  comma), paste it, and edit every field.
 *
 *  FIELD GUIDE
 *  - slug          → used internally for the section id, must be unique
 *  - sheetNumber   → the "A-10x" label shown next to the title
 *  - heroImage     → path under /public, e.g. "/images/projects/x.jpg"
 *  - images[]      → the 3 supporting figures (plans/sections/interiors).
 *                    `tag` is the short mono label (e.g. "L1", "SEC", "E")
 *  - githubUrl / liveUrl → optional; the buttons only render if set
 *  - results[]     → optional short stat list shown under the project
 *
 *  TO REPLACE AN IMAGE: drop your new file into
 *  `/public/images/projects/` and update the path here.
 * ============================================================
 */
export const projects: Project[] = [
  {
    slug: "family-residence",
    sheetNumber: "A-101",
    title: "Family Residence",
    type: "Single-family villa",
    scale: "3 storeys",
    description:
      "A private home for a family of five, balancing open shared living with independent, private space for each resident.",
    brief:
      "Design a private home for a family of five that gives each person a sense of independence, without breaking up the shared life of the household.",
    approach:
      "A restrained palette — light stucco facades and rectangular wood-framed windows — keeps the exterior calm and legible. The garden and a tiled path leading to a wood entry stair extend the living space outdoors and mark a clear sense of arrival.",
    outcome:
      "A layout organized around a clear split between shared, open living areas and quieter private zones, giving every resident comfortable, independent living within one connected home.",
    technologies: ["Revit", "AutoCAD", "Lumion"],
    heroImage: "/images/projects/p1-hero.jpg",
    images: [
      { src: "/images/projects/p1-detail-b.jpg", caption: "Floor plan", tag: "L1" },
      { src: "/images/projects/p1-detail-a.jpg", caption: "Elevations", tag: "E/S" },
      { src: "/images/projects/p1-detail-c.jpg", caption: "Interior, entry stair", tag: "INT" },
    ],
    results: [
      { label: "Storeys", value: "3" },
      { label: "Residents housed", value: "5" },
      { label: "Outdoor connection", value: "Garden + entry path" },
    ],
    featured: true,
  },
  {
    slug: "corner-cafe-office",
    sheetNumber: "A-102",
    title: "Corner Café & Office Building",
    type: "Mixed-use",
    scale: "Café + offices",
    description:
      "A ground-floor café with strong street presence, topped by office floors that read as a distinct, quieter volume.",
    brief:
      "Give a ground-floor café strong presence on a busy street corner, while keeping the office floors above it functionally and visually distinct.",
    approach:
      "A nearly full-height glass façade opens the café to the street and floods it with daylight, framed by dark timber and warm yellow accent panels at street level. Outdoor seating along the glazing invites people to linger, and small street trees soften the corner.",
    outcome:
      "Repeating rectangular windows give the upper floors a simple, modern rhythm, letting daylight reach deep into the office plates while keeping the café's identity firmly at street level.",
    technologies: ["Revit", "AutoCAD", "Lumion"],
    heroImage: "/images/projects/p2-hero.jpg",
    images: [
      { src: "/images/projects/p2-detail-b.jpg", caption: "Floor plan", tag: "L1" },
      { src: "/images/projects/p2-detail-c.jpg", caption: "Section A-A", tag: "SEC" },
      { src: "/images/projects/p2-detail-a.jpg", caption: "Interior, bar & seating", tag: "INT" },
    ],
    results: [
      { label: "Program", value: "Café + offices" },
      { label: "Ground floor glazing", value: "Near full-height" },
    ],
    featured: true,
  },
  {
    slug: "twin-villas",
    sheetNumber: "A-103",
    title: "Twin Villas Residence",
    type: "Residential",
    scale: "2 villas · 2 storeys each",
    description:
      "Two independent homes on one site, unified by a shared architectural language rather than a shared building.",
    brief:
      "House two households on one site as fully independent homes, without the development reading as two disconnected buildings.",
    approach:
      "Two matching two-storey villas share one architectural language — white stucco facades with dark wood detailing — so the pair reads as a single composition rather than a duplicated unit. Wood elements protrude at entry level to break up the massing.",
    outcome:
      "Rectangular windows bring consistent daylight into both volumes, and a shared, layered garden unifies the site between the two homes — two private residences that present as one coherent piece of architecture from the street.",
    technologies: ["Revit", "AutoCAD", "Lumion"],
    heroImage: "/images/projects/p3-hero.jpg",
    images: [
      { src: "/images/projects/p3-detail-a.jpg", caption: "Section, Villa A", tag: "SEC" },
      { src: "/images/projects/p3-detail-b.jpg", caption: "Section, Villa B", tag: "SEC" },
      { src: "/images/projects/p3-detail-c.jpg", caption: "Shared courtyard", tag: "EXT" },
    ],
    results: [
      { label: "Units", value: "2 independent villas" },
      { label: "Shared language", value: "Facade + garden" },
    ],
  },
  {
    slug: "general-hospital",
    sheetNumber: "A-104",
    title: "General Hospital — 300 Beds",
    type: "Institutional",
    scale: "300 beds",
    description:
      "An integrated hospital planned for serious clinical performance while staying calm and legible for patients and visitors.",
    brief:
      "Plan an integrated 300-bed hospital that supports serious clinical functions — surgery, emergency care, diagnostics — while still feeling calm for patients and visitors.",
    approach:
      "White facades with warm wood accents soften the scale of a large clinical building. Single and double patient rooms are each given full ensuite bathrooms, ventilation, and natural light, and operating rooms are planned around advanced ventilation and isolation systems.",
    outcome:
      "A large emergency department with dedicated parking is positioned for fast patient access, supported by laboratories, imaging, pharmacy, and physical therapy departments — a hospital designed for clinical performance and patient comfort in equal measure, using low-impact construction materials and renewable energy systems.",
    technologies: ["Revit", "AutoCAD", "Lumion"],
    heroImage: "/images/projects/p4-hero.jpg",
    images: [
      { src: "/images/projects/p4-detail-c.jpg", caption: "Ward floor plan", tag: "L1" },
      { src: "/images/projects/p4-detail-a.jpg", caption: "Facade elevation", tag: "E" },
      { src: "/images/projects/p4-detail-b.jpg", caption: "Support wing elevation", tag: "E" },
    ],
    results: [
      { label: "Patient beds", value: "300" },
      { label: "Room types", value: "Single & double, ensuite" },
      { label: "Energy approach", value: "Low-impact + renewable" },
    ],
    featured: true,
  },
  {
    slug: "sports-club-house",
    sheetNumber: "A-105",
    title: "Sports Club House",
    type: "Recreation / community",
    scale: "Courts, pool, play area",
    description:
      "A glazed sports facility that dissolves the line between indoor courts and the landscaped grounds outside.",
    brief:
      "Design a sports facility that feels open and welcoming rather than closed off, with room for both structured sport and informal family use.",
    approach:
      "An almost fully glazed façade dissolves the boundary between the indoor courts and the landscaped grounds outside, letting daylight reach deep into the building and giving passersby a clear view in. Basketball courts anchor the plan, supported by locker and service areas.",
    outcome:
      "The design leans fully into transparency and a contemporary material language, extending the club's use to families through an outdoor children's play area — community infrastructure, not a closed sports box.",
    technologies: ["Revit", "AutoCAD", "Lumion"],
    heroImage: "/images/projects/p5-hero.jpg",
    images: [
      { src: "/images/projects/p5-detail-b.jpg", caption: "Floor plan, courts & pool", tag: "L1" },
      { src: "/images/projects/p5-detail-a.jpg", caption: "Long section", tag: "SEC" },
      { src: "/images/projects/p5-detail-c.jpg", caption: "Entrance detail", tag: "EXT" },
    ],
    results: [
      { label: "Facade", value: "Near full glazing" },
      { label: "Program", value: "Courts + pool + play area" },
    ],
  },
  {
    slug: "hillside-residence",
    sheetNumber: "A-106",
    title: "Hillside Residence",
    type: "Single-family villa",
    scale: "3 storeys + roof terrace",
    description:
      "A compact family home with a rooftop pool and lounge terrace — resort-scale living on a restrained footprint.",
    brief:
      "Deliver a family home with genuinely resort-quality amenities — pool, lounge, generous living space — without losing a sense of restraint.",
    approach:
      "A white stucco volume with large dark-framed windows sits on a beige stone base that grounds the building in its landscaped site. Inside, an open-plan kitchen and living area connect to bedrooms finished in a neutral palette with warm accents.",
    outcome:
      "Full-height glazing keeps every room feeling larger than its footprint. The top floor is given over entirely to a swimming pool and lounge terrace — a compact footprint that still delivers a genuinely resort-scale living experience.",
    technologies: ["Revit", "AutoCAD", "Lumion"],
    heroImage: "/images/projects/p6-hero.jpg",
    images: [
      { src: "/images/projects/p6-detail-a.jpg", caption: "Floor plan", tag: "L2" },
      { src: "/images/projects/p6-detail-b.jpg", caption: "Roof terrace plan", tag: "L3" },
      { src: "/images/projects/p6-detail-c.jpg", caption: "Facade elevation", tag: "E" },
    ],
    results: [
      { label: "Storeys", value: "3 + roof terrace" },
      { label: "Top-floor program", value: "Pool + lounge" },
    ],
  },
];

/**
 * ============================================================
 *  ADDITIONAL CONCEPTS
 * ------------------------------------------------------------
 *  Smaller exploratory studies shown in a lighter-weight
 *  gallery below the main case studies. Same editing pattern
 *  as `projects` above.
 * ============================================================
 */
export const concepts: ConceptItem[] = [
  {
    title: "Hotel Tower — Concept",
    image: "/images/concepts/hotel-tower.jpg",
    description: "Add: project brief, floor plans & description",
  },
  {
    title: "Curved-Form Study",
    image: "/images/concepts/curved-form.jpg",
    description: "Add: project brief & description",
  },
  {
    title: "Residential Study",
    image: "/images/concepts/residential-study.jpg",
    description: "Add: project brief & description",
  },
];
