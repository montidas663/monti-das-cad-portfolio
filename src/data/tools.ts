export const standardsData = {
  software: [
    {
      name: "AutoCAD Electrical",
      focus:
        "Schematics, motor control circuits, wiring diagrams, single-line diagrams, panel layouts, wire numbering, and BOM documentation.",
      formats: ".DWG · .DXF · .PDF",
    },
    {
      name: "AutoCAD Mechanical 2D",
      focus:
        "Orthographic component drawings, shaft & bearing housing details, section views, tolerances, assembly drawings, and BOM tables.",
      formats: ".DWG · .DXF · .PDF",
    },
    {
      name: "AutoCAD Mechanical 3D",
      focus:
        "Native 3D solid component and assembly modelling, exploded views, internal cutaways, high-resolution renders, and derived 2D GA sheets.",
      formats: ".DWG · .PDF · .PNG",
    },
  ],
  draftingChecklist: [
    {
      code: "STD-01",
      title: "Layer & Lineweight Discipline",
      description:
        "Dedicated layers separating outlines, hidden edges, centre lines, hatching, dimensions, annotations, title blocks, and electrical wiring.",
    },
    {
      code: "STD-02",
      title: "Standardised Sheet Sizes",
      description:
        "Prepared cleanly for ISO A4, A3, A2, and A1 sheets (or custom client templates) with calibrated plot scales.",
    },
    {
      code: "STD-03",
      title: "Dimensioning & Tagging",
      description:
        "Verified dimension chains, tolerances, GD&T symbols, wire numbers, component tags, and balloon callouts aligned with BOMs.",
    },
    {
      code: "STD-04",
      title: "Revision & Title Blocks",
      description:
        "Every issued drawing carries drawing number, scale, projection standard, revision index, date, and drafter details.",
    },
  ],
  acceptedInputs: [
    "Hand-drawn sketches or marked-up photos",
    "Redlined PDF drawings & revision notes",
    "Existing DWG / DXF files needing updates",
    "Component lists, schedules, or specifications",
  ],
  deliverableFormats: [
    { format: ".DWG", note: "Native editable AutoCAD 2D / 3D source file" },
    { format: ".DXF", note: "Interchangeable CAD format for review or fabrication" },
    { format: ".PDF", note: "Scaled, print-ready vector drawing package" },
    { format: ".PNG", note: "High-resolution 3D rendered presentation views" },
  ],
};
