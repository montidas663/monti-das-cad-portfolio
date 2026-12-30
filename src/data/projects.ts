export type CadDiscipline =
  | "All"
  | "Electrical CAD"
  | "Mechanical 2D CAD"
  | "Mechanical 3D CAD";

export interface DrawingSheet {
  sheetNo: string;
  title: string;
  previewImage: string;
  pdfUrl?: string;
}

export interface CadDrawingProject {
  slug: string;
  code: string;
  drawingNo: string;
  discipline: Exclude<CadDiscipline, "All">;
  title: string;
  sheetSize: string;
  scale: string;
  revision: string;
  software: string;
  featured?: boolean;
  summary: string;
  technicalHighlights: string[];
  deliverables: string[];
  sheets: DrawingSheet[];
  disclaimer: string;
}

export const drawingsData: CadDrawingProject[] = [
  // ===== MECHANICAL 3D CAD (FLAGSHIP) =====
  {
    slug: "m04-industrial-helical-gearbox-3d",
    code: "M04",
    drawingNo: "MD-M03-001",
    discipline: "Mechanical 3D CAD",
    title: "Industrial Helical Gearbox 3D Assembly",
    sheetSize: "A3 Landscape (420 × 297 mm)",
    scale: "3D Solid / GA",
    revision: "Rev 01",
    software: "AutoCAD 2027 (3DSOLID)",
    featured: true,
    summary:
      "Flagship two-stage parallel-shaft helical gear reducer modelled natively as AutoCAD 3D solids on dedicated layers — complete with assembled isometric, exploded view, internal cutaway, individual component views, and derived 2D GA drawing.",
    technicalHighlights: [
      "Normal module mn = 3.0 mm | Helix angle β = 15° | Transverse module mt = 3.10583 mm.",
      "Stage 1: Z1 = 18 (d1 = 55.90 mm), Z2 = 54 (d2 = 167.71 mm), Ratio i1 = 3.00, Face width b1 = 36 mm.",
      "Stage 2: Z3 = 20 (d3 = 62.12 mm), Z4 = 52 (d4 = 161.50 mm), Ratio i2 = 2.60, Face width b2 = 42 mm.",
      "Identical stage centre distances: a1 = a2 = 111.81 mm | Total gear ratio: 7.80 : 1.",
    ],
    deliverables: [
      "Native AutoCAD 3D solid assembly, exploded & cutaway DWGs",
      "7 high-resolution PNG views (Assembly, Exploded, Cutaway, 2D GA & Components)",
      "Derived A3 2D General Arrangement PDF & BOM CSV",
    ],
    sheets: [
      {
        sheetNo: "VIEW 01",
        title: "Fully Assembled 3D Helical Gearbox — Isometric View",
        previewImage: "/portfolio/gearbox/01_Complete_Assembly_Isometric.png",
      },
      {
        sheetNo: "VIEW 02",
        title: "Exploded 3D Assembly View",
        previewImage: "/portfolio/gearbox/02_Exploded_Assembly_3D.png",
      },
      {
        sheetNo: "VIEW 03",
        title: "Internal Cutaway Sectional View (3D)",
        previewImage: "/portfolio/gearbox/03_Cutaway_Internal_View_3D.png",
      },
      {
        sheetNo: "COMP 01",
        title: "Component View — Stage 1 Gear Pair (Z1 / Z2)",
        previewImage: "/portfolio/gearbox/COMP_01_Stage1_Gear_Pair_Z1_Z2.png",
      },
      {
        sheetNo: "COMP 02",
        title: "Component View — Lower Gearbox Housing Base",
        previewImage: "/portfolio/gearbox/COMP_02_Housing_Base_Lower.png",
      },
      {
        sheetNo: "COMP 03",
        title: "Component View — Input Shaft Subassembly",
        previewImage: "/portfolio/gearbox/COMP_03_Input_Shaft_Subassembly.png",
      },
      {
        sheetNo: "MD-M03-001",
        title: "Derived 2D Engineering GA Drawing Sheet (A3)",
        previewImage: "/portfolio/gearbox/04_2D_Engineering_GA_Drawing.png",
        pdfUrl: "/portfolio/gearbox/MD_M03_001_Helical_Gearbox_GA.pdf",
      },
    ],
    disclaimer:
      "All dimensions, materials, and gear parameters are illustrative portfolio assumptions modelled natively in AutoCAD 2027 3D solids. Not stress-tested, thermally analysed, manufactured, or certified for production.",
  },

  // ===== ELECTRICAL CAD =====
  {
    slug: "e01-motor-control-system",
    code: "E01",
    drawingNo: "MD-E01-001 / 002",
    discipline: "Electrical CAD",
    title: "Industrial Three-Phase Motor Control System",
    sheetSize: "A3 Landscape (420 × 297 mm)",
    scale: "NTS",
    revision: "Rev A",
    software: "AutoCAD 2027 (ACADE Profile)",
    summary:
      "Two-sheet electrical drawing package for a 7.5 kW, 415 V AC 3-phase DOL motor starter: power & 230 V AC control schematics, contact cross-reference table, terminal strip layout (X1/X2), 11-item BOM, and general notes.",
    technicalHighlights: [
      "Motor basis: 7.5 kW, 415 V AC 3-Ph, 50 Hz, 4-pole (1450 RPM), IE2, IP55 (~14.0 A full-load current).",
      "Coordination basis (IEC 60947-4-1): Q0 32 A isolator, Q1 25 A MCCB, KM1 25 A AC-3 contactor, F1 12–18 A overload, F2 2 A MCB.",
      "Sheet 2 provides X1/X2 terminal strip layout, 11-item BOM, and general electrical notes.",
    ],
    deliverables: [
      "Editable native AutoCAD source files (.DWG)",
      "2× scaled A3 vector PDF sheets",
      "Terminal layout, BOM CSV & coordination notes",
    ],
    sheets: [
      {
        sheetNo: "MD-E01-001",
        title: "Sheet 1 — 3-Phase Power & 230 V AC Control Schematic (Rev 01)",
        previewImage: "/portfolio/MD_E01_001_Motor_Control_Schematic.png",
        pdfUrl: "/portfolio/MD_E01_Industrial_Motor_Control_System_REV01.pdf",
      },
      {
        sheetNo: "MD-E01-002",
        title: "Sheet 2 — Terminal Strip Layout, 11-Item BOM & Notes",
        previewImage: "/portfolio/MD_E01_002_Terminals_BOM_Notes.png",
        pdfUrl: "/portfolio/MD_E01_002_Terminals_BOM_Notes.pdf",
      },
    ],
    disclaimer:
      "Self-initiated illustrative portfolio project. Not approved, certified, built, or tested for field installation.",
  },
  {
    slug: "e02-power-distribution-system",
    code: "E02",
    drawingNo: "MD-E02-001 / 002",
    discipline: "Electrical CAD",
    title: "Industrial Power Distribution Single-Line Diagram",
    sheetSize: "A3 Landscape (420 × 297 mm)",
    scale: "NTS",
    revision: "Rev 01",
    software: "AutoCAD 2027 (ACADE Profile)",
    summary:
      "Two-sheet industrial power distribution drawing set featuring a structured Single-Line Diagram (SLD) paired with a feeder load schedule and electrical symbol legend.",
    technicalHighlights: [
      "Sheet 1 (MD-E02-001): Hierarchical Single-Line Diagram covering incoming supply, switchgear, and outgoing feeders.",
      "Sheet 2 (MD-E02-002): Feeder load schedule paired with a clean symbol legend.",
      "Includes companion CSV load schedule documentation matching drawing tags.",
    ],
    deliverables: [
      "2× native AutoCAD .DWG drawing files",
      "2× print-ready vector PDF sheets",
      "Structured CSV Load Schedule",
    ],
    sheets: [
      {
        sheetNo: "MD-E02-001",
        title: "Sheet 1 — Power Distribution Single-Line Diagram (SLD)",
        previewImage: "/portfolio/MD_E02_001_Power_Distribution_SLD.png",
        pdfUrl: "/portfolio/MD_E02_001_Power_Distribution_SLD.pdf",
      },
      {
        sheetNo: "MD-E02-002",
        title: "Sheet 2 — Load Schedule & Electrical Legend",
        previewImage: "/portfolio/MD_E02_002_Load_Schedule_Legend.png",
        pdfUrl: "/portfolio/MD_E02_002_Load_Schedule_Legend.pdf",
      },
    ],
    disclaimer:
      "All transformer ratings, fault levels, cable sizes, and demand factors are illustrative portfolio assumptions.",
  },
  {
    slug: "e03-control-panel-layout",
    code: "E03",
    drawingNo: "MD-E03-001",
    discipline: "Electrical CAD",
    title: "Industrial Electrical Control Panel Layout",
    sheetSize: "A3 Landscape (420 × 297 mm)",
    scale: "GA Layout",
    revision: "Rev 01",
    software: "AutoCAD 2027 (ACADE Profile)",
    summary:
      "General arrangement drawing of a 600 W × 800 H × 250 D mm IP54 control panel detailing internal backplate layout (540 × 740 mm), DIN rails, PVC ducts, gland plate, terminal blocks, and front door elevation.",
    technicalHighlights: [
      "Internal mounting plate (540 × 740 mm) with 35 mm DIN rails and slotted PVC wire ducts.",
      "Bottom cable entry gland plate (6× PG16/PG21) and X1/X2 terminal strip clearances.",
      "Front door elevation, mounting hole details, fabrication notes, and component schedule.",
    ],
    deliverables: [
      "Editable AutoCAD .DWG general arrangement file",
      "Scaled vector PDF panel layout sheet",
      "Component schedule CSV",
    ],
    sheets: [
      {
        sheetNo: "MD-E03-001",
        title: "Control Panel General Arrangement & Front Door Elevation",
        previewImage: "/portfolio/MD_E03_001_Control_Panel_Layout.png",
        pdfUrl: "/portfolio/MD_E03_001_Control_Panel_Layout.pdf",
      },
    ],
    disclaimer:
      "Illustrative engineering portfolio drawing only; not approved or certified for fabrication or installation.",
  },

  // ===== MECHANICAL 2D CAD =====
  {
    slug: "m01-transmission-shaft",
    code: "M01",
    drawingNo: "MD-M01-001",
    discipline: "Mechanical 2D CAD",
    title: "Precision Industrial Transmission Shaft",
    sheetSize: "A3 Landscape (420 × 297 mm)",
    scale: "1:1 (mm)",
    revision: "Rev 01",
    software: "AutoCAD 2027",
    summary:
      "Fully dimensioned 1:1 2D manufacturing detail drawing of a stepped industrial transmission shaft with tolerance fits, keyway, snap-ring groove, relief undercut, GD&T concentricity, and surface finish symbols.",
    technicalHighlights: [
      "Verified axial dimension chain: 40 + 46 + 26 + 50 + 58 = 220 mm (overall 220 ±0.2 mm).",
      "Fits: Ø28 k6 (input), Ø40 g6 (gear seat), Ø60 collar, Ø42 h6 journal, Ø32 h7 output.",
      "GD&T concentricity Ø0.02 A–B, surface finish (Ra 0.8 / Ra 1.6), 10W×36L keyway, and snap-ring groove.",
    ],
    deliverables: [
      "Editable AutoCAD .DWG part drawing (1:1 mm)",
      "Print-ready vector PDF detail sheet",
      "Dimension chain & tolerance notes",
    ],
    sheets: [
      {
        sheetNo: "MD-M01-001",
        title: "Stepped Transmission Shaft — Detailed Part Drawing",
        previewImage: "/portfolio/MD_M01_001_Transmission_Shaft.png",
        pdfUrl: "/portfolio/MD_M01_001_Transmission_Shaft.pdf",
      },
    ],
    disclaimer:
      "Illustrative engineering portfolio drawing only; not stress-analyzed, manufactured, or certified.",
  },
  {
    slug: "m02-bearing-housing",
    code: "M02",
    drawingNo: "MD-M02-001",
    discipline: "Mechanical 2D CAD",
    title: "Industrial Bearing Housing",
    sheetSize: "A3 Landscape (420 × 297 mm)",
    scale: "1:1 (mm)",
    revision: "Rev 01",
    software: "AutoCAD 2027",
    summary:
      "Multi-view orthographic component drawing of a 6206 pedestal bearing housing featuring Full Section A–A with ISO hatching, base mounting pattern, precision bearing bore fit, and M8×1.25 oil port detail.",
    technicalHighlights: [
      "Base footprint: 160 × 62 mm, 44 mm shaft centre height, 4× Ø13 mounting holes (124 × 38 mm pattern).",
      "Machined fits: Ø62 H7 bearing seat, Ø48 locating shoulder, and Ø40 clearance bore.",
      "Full Section A–A with ISO hatching and M8×1.25 lubrication port callout.",
    ],
    deliverables: [
      "Editable AutoCAD .DWG orthographic file",
      "Plot-ready vector PDF detail sheet",
      "Clean section & hatching layers",
    ],
    sheets: [
      {
        sheetNo: "MD-M02-001",
        title: "Pedestal Bearing Housing — Multi-View & Section A–A",
        previewImage: "/portfolio/MD_M02_001_Bearing_Housing.png",
        pdfUrl: "/portfolio/MD_M02_001_Bearing_Housing.pdf",
      },
    ],
    disclaimer:
      "Illustrative engineering portfolio drawing only; not stress-analyzed, manufactured, or certified.",
  },
  {
    slug: "m03-gearbox-assembly",
    code: "M03",
    drawingNo: "MD-M03-001 (2D)",
    discipline: "Mechanical 2D CAD",
    title: "Mechanical Engineering Assembly Drawing",
    sheetSize: "A3 Landscape (420 × 297 mm)",
    scale: "Assembly (mm)",
    revision: "Rev 01",
    software: "AutoCAD 2027",
    summary:
      "2D mechanical assembly drawing for a 2.0:1 spur-gear reduction gearbox (module m = 3 mm, 20° pressure angle, 90.0 mm centre distance) complete with section/end views, balloon callouts, and structured BOM CSV.",
    technicalHighlights: [
      "Gear geometry basis: module m = 3 mm, 20° pressure angle, pinion Z1 = 20 (d1 = 60 mm), gear Z2 = 40 (d2 = 120 mm).",
      "Centre distance verification: a = m(Z1 + Z2)/2 = 90.0 mm aligned across section & end views.",
      "Includes numbered balloon callouts and companion CSV Bill of Materials.",
    ],
    deliverables: [
      "Editable AutoCAD .DWG assembly drawing",
      "Vector PDF assembly sheet with callouts",
      "Structured CSV Bill of Materials",
    ],
    sheets: [
      {
        sheetNo: "MD-M03-001",
        title: "2:1 Reduction Gearbox — 2D Section, End View & BOM",
        previewImage: "/portfolio/MD_M03_001_Gearbox_Assembly.png",
        pdfUrl: "/portfolio/MD_M03_001_Gearbox_Assembly.pdf",
      },
    ],
    disclaimer:
      "Illustrative engineering portfolio assembly drawing only; not manufactured, gear-stress analyzed, or certified.",
  },
];
