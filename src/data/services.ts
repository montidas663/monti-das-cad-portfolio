export interface CadService {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  scopeItems: string[];
  deliverables: string[];
  fileFormats: string[];
  visualImage: string;
  visualAlt: string;
  enquiryCategory: string;
}

export const servicesData: CadService[] = [
  {
    id: "autocad-electrical",
    code: "SERVICE 01",
    title: "AutoCAD Electrical",
    shortTitle: "Electrical CAD Design",
    tagline: "Schematics, motor control circuits, SLDs & panel layouts",
    summary:
      "Clean, accurately layered electrical CAD drafting and documentation structured for straightforward review by engineers, panel builders, and contractors.",
    scopeItems: [
      "Electrical schematic drafting",
      "Motor control circuits",
      "Electrical wiring diagrams",
      "Single-line diagrams",
      "Electrical panel layouts",
      "Electrical documentation",
    ],
    deliverables: [
      "Editable AutoCAD Electrical .DWG / .DXF files",
      "Scaled vector PDF drawing sets with title blocks",
      "Wire tags, terminal layouts & BOM schedules",
    ],
    fileFormats: [".DWG", ".DXF", ".PDF"],
    visualImage: "/portfolio/MD_E01_001_Motor_Control_Schematic.png",
    visualAlt: "AutoCAD Electrical schematic drawing sample (MD-E01-001)",
    enquiryCategory: "AutoCAD Electrical",
  },
  {
    id: "autocad-mechanical-2d",
    code: "SERVICE 02",
    title: "AutoCAD Mechanical 2D",
    shortTitle: "Mechanical 2D Drafting",
    tagline: "Component drawings, shafts, bearing housings & assemblies",
    summary:
      "Disciplined 2D orthographic engineering drawings with clear section views, dimension chains, tolerances, surface finish callouts, and structured parts lists.",
    scopeItems: [
      "Engineering drawings",
      "Mechanical component drawings",
      "Shaft drawings",
      "Bearing housing drawings",
      "Assembly drawings",
      "Technical detailing",
    ],
    deliverables: [
      "Editable 2D AutoCAD Mechanical .DWG / .DXF files",
      "Print-ready PDF drawings (A4 / A3 / A2)",
      "Orthographic views, hatching & BOM tables",
    ],
    fileFormats: [".DWG", ".DXF", ".PDF"],
    visualImage: "/portfolio/MD_M02_001_Bearing_Housing.png",
    visualAlt: "AutoCAD Mechanical 2D bearing housing drawing sample (MD-M02-001)",
    enquiryCategory: "AutoCAD Mechanical 2D",
  },
  {
    id: "autocad-mechanical-3d",
    code: "SERVICE 03",
    title: "AutoCAD Mechanical 3D",
    shortTitle: "Mechanical 3D Modelling",
    tagline: "3D solid modelling, assemblies, exploded & cutaway views",
    summary:
      "Detailed native 3D solid mechanical modelling in AutoCAD — covering complete assemblies, exploded visualisations, internal cutaways, and derived 2D GA drawings.",
    scopeItems: [
      "3D mechanical modelling",
      "Mechanical component modelling",
      "Industrial product modelling",
      "Assembly modelling",
      "Exploded views",
      "Sectional visualisation",
      "2D drawings derived from 3D models",
    ],
    deliverables: [
      "Native AutoCAD 3D solid assembly (.DWG)",
      "High-resolution assembled, exploded & cutaway renders",
      "Derived 2D general arrangement PDF & BOM",
    ],
    fileFormats: [".DWG", ".PDF", ".PNG"],
    visualImage: "/portfolio/gearbox/01_Complete_Assembly_Isometric.png",
    visualAlt: "AutoCAD 3D Industrial Helical Gearbox assembly render",
    enquiryCategory: "AutoCAD Mechanical 3D",
  },
];
