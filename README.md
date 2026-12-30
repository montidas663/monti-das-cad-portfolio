# Monti Das — CAD Design & Drafting Engineer Portfolio

Professional portfolio website of **Monti Das** (B.E. Electrical Engineering, Jadavpur University, Kolkata, India), specialising exclusively in **AutoCAD Electrical**, **AutoCAD Mechanical 2D**, and **AutoCAD Mechanical 3D Modelling**.

## Services Offered

1. **AutoCAD Electrical Design & Drafting** — Electrical schematics, motor control circuits, wiring diagrams, single-line diagrams (SLD), electrical panel layouts, and documentation.
2. **AutoCAD Mechanical 2D Drafting** — Engineering drawings, component drawings, shaft & bearing housing drawings, assembly drawings, and technical detailing.
3. **AutoCAD Mechanical 3D Modelling** — 3D solid mechanical modelling, assemblies, exploded views, internal cutaway visualisations, and derived 2D GA drawings.

## Portfolio Projects Included

- **E01** — Industrial Three-Phase Motor Control System (7.5 kW DOL, 2 sheets + PDF)
- **E02** — Industrial Power Distribution Single-Line Diagram & Load Schedule (2 sheets + PDF)
- **E03** — Industrial Electrical Control Panel Layout (600×800×250 mm IP54, PDF)
- **M01** — Precision Industrial Transmission Shaft (1:1 mm, GD&T, PDF)
- **M02** — Industrial Bearing Housing (6206 Pedestal, Full Section A–A, PDF)
- **M03** — Mechanical Engineering Assembly Drawing (2:1 Reduction Gearbox 2D, PDF)
- **M04** — Industrial Helical Gearbox 3D Assembly (Flagship 3D — 7 views + derived 2D GA PDF)

## Website Features

- Minimal Swiss-editorial engineering studio palette (`#F5F3EE` Warm Ivory, `#EAE8E1` Soft Stone, `#252A30` Deep Graphite, `#A7835A` Muted Bronze, `#172536` Midnight Navy).
- Filterable portfolio gallery (`All`, `Electrical CAD`, `Mechanical 2D CAD`, `Mechanical 3D CAD`).
- Dedicated project detail pages with **fullscreen Zoom View lightbox**, **Open PDF**, and **Download PDF** controls.
- Working `mailto:`-based paid-project enquiry brief builder with one-click email copy (`montidas2006@gmail.com`).
- Responsive desktop, tablet, and mobile layouts.

## Technologies Used

- **Next.js 16** (App Router, Turbopack)
- **React 19** & **TypeScript 5**
- **Tailwind CSS v4**
- **Lucide React** icons
- Google Fonts via `next/font/google`: **Space Grotesk**, **Inter**, **IBM Plex Mono**

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                  # Homepage
│   ├── services/page.tsx         # 3 CAD service disciplines
│   ├── projects/page.tsx         # Filterable 7-project gallery
│   ├── projects/[slug]/page.tsx  # Project detail, zoom & PDF downloads
│   ├── about/page.tsx            # Engineer profile & background
│   ├── tools/page.tsx            # CAD standards & deliverables
│   └── contact/page.tsx          # Paid project enquiry form
├── components/                   # Header, Footer, DrawingsGallery, ProjectLightboxGallery, ContactForm
└── data/                         # Structured site, services, projects, about & standards data
public/
├── images/                       # Portrait and studio assets
└── portfolio/                    # Exported CAD PNG previews & PDFs (+ /gearbox/)
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Deployment (GitHub + Netlify)

- **Repository:** `monti-das-cad-portfolio` (branch: `main`)
- **Hosting:** Netlify (Free plan) using `@netlify/plugin-nextjs`
- **Build command:** `npm run build`
- **Node version:** `22`

Every push to `main` triggers an automatic Netlify production build and deployment.
