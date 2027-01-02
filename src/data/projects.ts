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
  // ===== NEW FLAGSHIP PROJECTS (ELECTRICAL POWER, MECHANICAL 2D, 3D & 3D PRINTING) =====
  {
    slug: "e07-power-plant-220kv-gis-sld",
    code: "E07",
    drawingNo: "MD-E07-001",
    discipline: "Electrical CAD",
    title: "200 MW Combined-Cycle Power Plant & 220 kV GIS SLD",
    sheetSize: "A2 Landscape (594 × 420 mm)",
    scale: "NTS",
    revision: "Rev 01",
    software: "AutoCAD 2027 (ACADE Profile)",
    summary:
      "Master Single-Line Diagram for a 200 MW combined-cycle power plant and 220 kV One-and-a-Half Breaker (1.5 CB) GIS switchyard: dual 65 MW gas turbines, 70 MW steam turbine, three 85 MVA GSU transformers, 9 SF₆ breakers, IBT tie, black-start DG, and full ANSI relay legend.",
    technicalHighlights: [
      "Generation: 2× 65 MW GT + 70 MW STG (11.5 kV, 0.8 PF, 50 Hz) with GCBs and high-resistance NGR neutral earthing.",
      "EHV GIS: 3-diameter One-and-a-Half Breaker (1.5 CB) 220 kV scheme (9 SF₆ CBs, 2000 A Al, 50 kA / 3 s).",
      "Auxiliaries: 60 MVA 220/66 kV inter-bus transformer, dual 10 MVA UATs, 2.5 MVA Black-Start DG, 110 V DC & IEC 61850 GOOSE.",
    ],
    deliverables: [
      "Editable native AutoCAD 2027 .DWG source file",
      "Scaled vector A2 PDF master SLD sheet",
      "Equipment rating schedule & ANSI C37.2 relay legend",
    ],
    sheets: [
      {
        sheetNo: "MD-E07-001",
        title: "200 MW Power Plant & 220 kV 1.5-CB GIS Master SLD (A2)",
        previewImage: "/portfolio/MD_E07_001_PowerPlant_220kV_SLD.png",
        pdfUrl: "/portfolio/MD_E07_001_PowerPlant_220kV_SLD.pdf",
      },
    ],
    disclaimer:
      "Self-initiated illustrative portfolio drawing; not issued for construction or utility protection relay settings.",
  },
  {
    slug: "e06-grid-substation-132-33-11kv-sld",
    code: "E06",
    drawingNo: "MD-E06-001",
    discipline: "Electrical CAD",
    title: "132 / 33 / 11 kV Grid Substation Master Single-Line Diagram",
    sheetSize: "A2 Landscape (594 × 420 mm)",
    scale: "NTS",
    revision: "Rev 01",
    software: "AutoCAD 2027 (ACADE Profile)",
    summary:
      "Comprehensive three-voltage substation SLD featuring a 132 kV double main busbar AIS switchyard with bus-coupler, dual 40/50 MVA OLTC power transformers, sectionalised 33 kV GIS switchgear with 10 MVAr detuned capacitor bank, 11 kV feeders, 110 V DC battery/charger, and IEC 61850 SCADA.",
    technicalHighlights: [
      "132 kV Double Busbar (1250 A Al, 40 kA / 3 s) with SF₆ breakers, CVTs, ZnO surge arresters & busbar/line protection.",
      "2× 40/50 MVA 132/33 kV YNd11 OLTC power transformers feeding 33 kV GIS (1600 A Cu, 31.5 kA / 3 s) & 10 MVAr cap bank.",
      "2× 10 MVA 33/11 kV distribution transformers, 500 kVA aux transformer, 200 Ah Ni-Cd 110 V DC system & PRP SCADA.",
    ],
    deliverables: [
      "Editable native AutoCAD 2027 .DWG source file",
      "Scaled vector A2 PDF master SLD sheet",
      "Equipment fault-level schedule, ANSI legend & IEC symbol key",
    ],
    sheets: [
      {
        sheetNo: "MD-E06-001",
        title: "132 / 33 / 11 kV Grid Substation Master SLD (A2)",
        previewImage: "/portfolio/MD_E06_001_HV_Substation_SLD.png",
        pdfUrl: "/portfolio/MD_E06_001_HV_Substation_SLD.pdf",
      },
    ],
    disclaimer:
      "Self-initiated illustrative portfolio drawing; ratings, CT ratios, and fault levels are design-basis assumptions.",
  },
  {
    slug: "m05-two-stage-centrifugal-pump-ga",
    code: "M05",
    drawingNo: "MD-M05-001",
    discipline: "Mechanical 2D CAD",
    title: "Two-Stage Centrifugal Pump 2D Sectional GA & BOM",
    sheetSize: "A2 Landscape (594 × 420 mm)",
    scale: "1:2 (mm)",
    revision: "Rev 01",
    software: "AutoCAD 2027",
    summary:
      "API 610-style horizontal two-stage centrifugal pump general arrangement with hatched longitudinal Section A–A, DN150 PN40 end flange view, ISO 1101 concentricity GD&T frame, ballooned 12-item Bill of Materials, and hydraulic performance summary.",
    technicalHighlights: [
      "Section A–A detailing dual SS 316 closed radial impellers, interstage diaphragm, wear rings & mechanical seal cartridge.",
      "6312-2RS & 22212 E bearings, stepped 42CrMo4 shaft, flexible spacer coupling & fabricated skid baseplate.",
      "End view DN150 PN40 flange (8× Ø18 on Ø240 PCD), concentricity Ø0.03 M A–B & Ra 0.8 surface finish callout.",
    ],
    deliverables: [
      "Editable native AutoCAD 2027 .DWG assembly drawing",
      "Vector A2 PDF sectional GA sheet",
      "12-item BOM & hydraulic design summary",
    ],
    sheets: [
      {
        sheetNo: "MD-M05-001",
        title: "Two-Stage Centrifugal Pump — Section A–A GA, Flange & BOM",
        previewImage: "/portfolio/MD_M05_001_Centrifugal_Pump_GA.png",
        pdfUrl: "/portfolio/MD_M05_001_Centrifugal_Pump_GA.pdf",
      },
    ],
    disclaimer:
      "Self-initiated illustrative mechanical portfolio GA; not pressure-tested, manufactured, or certified.",
  },
  {
    slug: "m06-planetary-gear-actuator-3d",
    code: "M06",
    drawingNo: "MD-M06-001",
    discipline: "Mechanical 3D CAD",
    title: "Epicyclic Planetary Gear Actuator 3D Solid & 4-View Plate",
    sheetSize: "A2 Landscape (594 × 420 mm)",
    scale: "3D Solid / Plate",
    revision: "Rev 01",
    software: "AutoCAD 2027 (3DSOLID)",
    summary:
      "Single-stage epicyclic planetary gear actuator modelled natively as AutoCAD 2027 3D solids, presented on a 4-panel technical plate with shaded 3D isometric assembly, exploded axial view, front orthographic gear train, verified kinematics, and BOM.",
    technicalHighlights: [
      "Coaxial condition verified: Zr = Zs + 2·Zp → 66 = 18 + 2(24) with normal module m = 2.5 mm, 20° pressure angle.",
      "3-planet assembly condition verified: (Zs + Zr) / Np = 84 / 3 = 28 (exact integer spacing at 120°).",
      "Fixed-ring reduction ratio: i = 1 + Zr / Zs = 4.67 : 1; face width b = 22 mm.",
    ],
    deliverables: [
      "Native AutoCAD 2027 3DSOLID .DWG model",
      "4-panel A2 technical plate PNG & PDF",
      "Kinematics verification & major parts BOM",
    ],
    sheets: [
      {
        sheetNo: "MD-M06-001",
        title: "Epicyclic Planetary Actuator — 3D Assembly, Exploded & Ortho Plate",
        previewImage: "/portfolio/MD_M06_001_Planetary_Gearbox_3D.png",
        pdfUrl: "/portfolio/MD_M06_001_Planetary_Gearbox_3D.pdf",
      },
    ],
    disclaimer:
      "Self-initiated illustrative 3D portfolio model; not FEA-validated, heat-treated, or load-certified.",
  },
  {
    slug: "s01-harmonic-trefoil-knot-sculpture",
    code: "S01",
    drawingNo: "MD-S01-001",
    discipline: "Mechanical 3D CAD",
    title: "Harmonic Trefoil Knot — 3D Printable Bronze Sculpture",
    sheetSize: "A2 Presentation Plate",
    scale: "148 × 146 × 65 mm",
    revision: "Rev 01",
    software: "Parametric 3D / Binary STL",
    summary:
      "Gallery-style fluted (2,3) torus-knot desk sculpture designed for Resin SLA and Matte Bronze FDM 3D printing. Supplied as a watertight 13,200-facet binary STL mesh with twisted 6-flute cross-section and full studio print-spec plate.",
    technicalHighlights: [
      "13,200 manifold triangle facets exported as binary .STL ready for PrusaSlicer, Bambu Studio, or Cura.",
      "Envelope: 148 × 146 × 65 mm with twisted 6-flute cross-section modulated along the (2,3) knot path.",
      "Recommended print: 0.05 mm SLA or 0.12 mm Matte Bronze PLA, 15% gyroid infill, light tree supports.",
    ],
    deliverables: [
      "Watertight binary .STL mesh (13,200 facets)",
      "High-resolution studio print specification plate",
      "Slicer parameters & material guidance",
    ],
    sheets: [
      {
        sheetNo: "MD-S01-001",
        title: "Harmonic Trefoil Knot — Studio Render & 3D Print Plate",
        previewImage: "/portfolio/MD_S01_001_Torus_Knot_Sculpture.png",
      },
    ],
    disclaimer:
      "Self-initiated parametric 3D-printable art sculpture (non-commercial portfolio piece).",
  },
  {
    slug: "s02-fibonacci-lotus-vessel-sculpture",
    code: "S02",
    drawingNo: "MD-S02-001",
    discipline: "Mechanical 3D CAD",
    title: "Fibonacci Lotus Vessel — 3D Printable Ceramic Sculpture",
    sheetSize: "A2 Presentation Plate",
    scale: "Ø128 × 190 mm",
    revision: "Rev 01",
    software: "Parametric 3D / Binary STL",
    summary:
      "Counter-twisted 16-rib parametric amphora vessel designed specifically for 100% support-free FDM Spiral Vase mode and matte terracotta PLA / ceramic 3D printing. Manifold 25,800-facet binary STL mesh with max overhang ≤ 38°.",
    technicalHighlights: [
      "25,800 manifold triangle facets exported as binary .STL with smooth amphora base, belly, neck & flared rim.",
      "16 dual-helical sinusoidal lotus flutes engineered for max overhang ≤ 38° (100% support-free).",
      "Spiral Vase mode ready (0.6–0.8 mm nozzle, 0.20 mm layer, 2.4 mm solid bottom layers, ~145 g PLA).",
    ],
    deliverables: [
      "Watertight binary .STL mesh (25,800 facets)",
      "High-resolution studio print specification plate",
      "Spiral-vase slicing & orientation specs",
    ],
    sheets: [
      {
        sheetNo: "MD-S02-001",
        title: "Fibonacci Lotus Vessel — Studio Render & 3D Print Plate",
        previewImage: "/portfolio/MD_S02_001_Fibonacci_Lotus_Vessel.png",
      },
    ],
    disclaimer:
      "Self-initiated parametric 3D-printable art sculpture (non-commercial portfolio piece).",
  },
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
