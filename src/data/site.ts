export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Monti Das",
  brandMark: "MONTI DAS",
  role: "CAD Design & Drafting Engineer",
  specializationLine:
    "AutoCAD Electrical · AutoCAD Mechanical 2D · AutoCAD Mechanical 3D",
  academicSummary:
    "B.E. Electrical Engineering · Jadavpur University, Kolkata, India.",
  location: "Kolkata, India",
  availability: "AVAILABLE FOR PAID CAD PROJECTS.",
  email: "montidas2006@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/montidas",
    github: "https://github.com/montidas663",
  },
  cvUrl: null as string | null,
  seoDescription:
    "Monti Das — Independent CAD Design & Drafting Engineer specialising exclusively in AutoCAD Electrical, AutoCAD Mechanical 2D drafting, and AutoCAD 3D mechanical modelling.",
  keywords: [
    "CAD Design & Drafting Engineer",
    "AutoCAD Electrical",
    "AutoCAD Mechanical 2D",
    "AutoCAD Mechanical 3D",
    "3D Mechanical Modelling",
    "Industrial Helical Gearbox 3D CAD",
    "Electrical Panel Layout",
    "Single-Line Diagrams",
    "Engineering Drawings",
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Standards", href: "/tools" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  hero: {
    eyebrow: "CAD DESIGN & DRAFTING STUDIO",
    headlineLine1: "ENGINEERING DESIGN.",
    headlineLine2: "PRECISION IN EVERY DETAIL.",
    description:
      "I am Monti Das, an Electrical Engineering undergraduate at Jadavpur University, specialising in AutoCAD Electrical, AutoCAD Mechanical and 3D mechanical modelling. I create precise engineering drawings, technical documentation and detailed mechanical CAD models for professional project requirements.",
    primaryCta: { label: "EXPLORE PROJECTS", href: "/projects" },
    secondaryCta: { label: "DISCUSS A PROJECT", href: "/contact" },
  },
  servicePillars: [
    { num: "01", label: "Electrical CAD Design", href: "/services#autocad-electrical" },
    { num: "02", label: "Mechanical 2D Drafting", href: "/services#autocad-mechanical-2d" },
    { num: "03", label: "Mechanical 3D Modelling", href: "/services#autocad-mechanical-3d" },
  ],
  workflowSteps: [
    {
      step: "01",
      title: "Scope & Input Review",
      detail:
        "Confirm sketches, redlined PDFs, specifications, sheet standards, title block format, and expected deliverables.",
    },
    {
      step: "02",
      title: "Drafting & 3D Modelling",
      detail:
        "Build organised AutoCAD Electrical schematics, 2D mechanical drawings, or native 3D solid assemblies with disciplined layers.",
    },
    {
      step: "03",
      title: "Annotation & Checking",
      detail:
        "Verify dimensions, tolerances, wire tags, cross-references, BOM counts, and clearance details before issuing check prints.",
    },
    {
      step: "04",
      title: "Final Studio Delivery",
      detail:
        "Deliver editable .DWG/.DXF source files, high-resolution renders (for 3D), and scaled print-ready PDF drawing packages.",
    },
  ],
};
