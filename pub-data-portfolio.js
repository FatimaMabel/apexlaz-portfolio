const PACKAGES = {
  "Stage 0": {
    eye: "ENTRY DIAGNOSTIC // 1-WEEK COMPLIANCE AUDIT",
    title: "Stage 0: 1-Week Pilot Submittal & CDE Audit",
    sub: "Client-side verification sweep (4 Owner-Portal engines active here; 3 pre-submittal engines run on the Contractor Portal) across up to 340 drawings.",
    dur: "Fixed One-Time Diagnostic • 340-Sheet Cap • 5 Business Days (Read-Only Intake)",
    cta: "Simulate Stage 0 Intake",
    bullets: [
      "Client Portal Engines (4/7): Dual-Payload QR Stamping, 180 DPI Red/Blue Pixel Diff, ISO 19650-2 Metadata Validator & 2-Stream Byte-Parity Verifier",
      "Contractor Portal Engines (3/7): Pre-submittal batch intake, contractor markup staging & internal transmittal prep (separate workbench)",
      "Deliverable: Signed exception register + prioritized CDE remediation roadmap"
    ]
  },
  "Package A": {
    eye: "CORE LIFECYCLE // PRE-CONSTRUCTION",
    title: "Package A: Pre-Construction CDE & Permit Readiness",
    sub: "Baseline CDE folder architecture, Master Document Register (MDR), and permit gatekeeping.",
    dur: "One-Time Baseline Setup • Non-Destructive Overlay • Zero Storage Bloat",
    cta: "Simulate Package A Intake",
    bullets: [
      "ISO 19650-2 container hierarchy, naming matrix & live MDR setup",
      "Pre-submission validation for Municipal Building & Zoning portals",
      "Dual-Payload QR baseline stamped on Issued-for-Permit sheets"
    ]
  },
  "Package B": {
    eye: "CORE LIFECYCLE // ACTIVE CONSTRUCTION",
    title: "Package B: Active Construction Submittal & RFI Control",
    sub: "Twice-daily submittal reconciliation, revision delta audits, and field print QR verification.",
    dur: "Active Construction Retainer • Twice-Daily Sync • Zero Client File Custody",
    cta: "Simulate Package B Intake",
    bullets: [
      "AM/PM Procore & Municipal Portal submittal and RFI log reconciliation",
      "Automated 180 DPI Red/Blue pixel diff & SHA-256 revision ledger",
      "Field print QR verification + site walkthrough video byte-parity check"
    ]
  },
  "Package C": {
    eye: "CORE LIFECYCLE // POST-CONSTRUCTION & CLOSEOUT",
    title: "Package C: Verified Closeout, O&M & As-Built Handover",
    sub: "Tamper-evident digital closeout binder, verified As-Built parity, and handover manifest.",
    dur: "One-Time Handover Gate • Portable Manifest • No Vendor Lock-In",
    cta: "Simulate Package C Intake",
    bullets: [
      "Cross-checked As-Built drawings, O&M manuals, warranties & redlines",
      "Procore-to-Archive video walkthrough byte parity & zone manifest",
      "Executive SHA-256 Handover Manifest certifying register integrity"
    ]
  }
};

const RECORDS = [
  { id: "APX-FMCL-V1-00-DR-A-0101", title: "Architectural Site Plan & Municipal Zoning Compliance", disc: "Architecture", stage: "Package A", rev: "P03 • Issued for Permit", hash: "e334d598a95e0ae7c586d4786c6af9198d8a5bd267b5bd2d7a73158b955aecff", note: "Module: Dual-Payload QR Stamping Engine — QR block verified at Bottom-Right titleblock." },
  { id: "APX-FMCL-V1-01-DR-S-0204", title: "Structural Foundation & Anchor Bolt Framing Plan", disc: "Structural", stage: "Package A", rev: "P02 • Structural Check", hash: "b5258f594989900ca0f62a2d9273b95e556c37186fbcac02bf0028aac59b3a33", note: "Module: 180 DPI Red/Blue Pixel Diff — 0.42% pixel delta; all gridline edits clouded." },
  { id: "APX-FMCL-V1-01-DR-P-0502", title: "Underground Storm & Sanitary Invert Profile", disc: "Plumbing / Civil", stage: "Package A", rev: "P01 • Permit Baseline", hash: "be52cb18d113de7fcfe7392e9af4cf6fd48acc9ace4ae7e96c2e1ecb0d15f2d0", note: "Module: ISO 19650-2 Metadata Validator — Container code, origin & status verified." },
  { id: "APX-FMCL-V1-00-RP-Q-0001", title: "1-Week Pilot Submittal & Naming Audit Report (340 Sheets)", disc: "Document Control", stage: "Stage 0", rev: "V01 • Baseline Audit", hash: "0baea04785d4cbace1661aded91f260799e544f06878d2c3a6c911ac17a392c5", note: "Client-side 4-engine verification sweep across 340 legacy contractor drawings; 28 naming & metadata exceptions flagged." },
  { id: "APX-FMCL-V1-02-SH-M-0310", title: "HVAC Rooftop Equipment Schedule & Submittal Package", disc: "Mechanical", stage: "Package B", rev: "C01 • For Construction", hash: "518669cc2b417f9b1c39b23941b154f5949dd99bee6b11d05527f8b15ba82b2c", note: "Synced with Procore Submittal #042; metadata & revision code verified." },
  { id: "APX-FMCL-V1-03-DR-E-0412", title: "Main Switchgear Single-Line & Load Schedule", disc: "Electrical", stage: "Package B", rev: "C02 • Revised Construction", hash: "5e54682ccd294ac2b104d84a75326dfe9b290d0bc5af5774ec621b6ffb1d8a8c", note: "Module: 180 DPI Red/Blue Pixel Diff — 0.87% pixel delta; breaker rating update clouded." },
  { id: "APX-FMCL-V1-02-RF-A-0118", title: "RFI-018 Curtain Wall Slab-Edge Tolerance Resolution", disc: "Architecture", stage: "Package B", rev: "C01 • Closed / Incorporated", hash: "98b7e68c5e541b4b6b3f8919c1d2fb348f8fbaff75af7bd5ee310c3085989e50", note: "Linked to ASI-004; field QR payload updated to current construction revision." },
  { id: "APX-FMCL-V1-XX-VD-Z-0901", title: "Level 02 MEP Overhead Rough-In Walkthrough Video Manifest", disc: "Closeout / QA", stage: "Package C", rev: "C02 • Handover Verified", hash: "ecc46b6a2e59554efd64f8cce48e918cd3b23f3d06a0d20e08f31d61948f96c8", note: "Module: 2-Stream Byte-Parity Verifier — Linked to Clip QR-Z02-MEP (0.00 KB drift)." },
  { id: "APX-FMCL-V1-XX-OM-M-0804", title: "Mechanical Commissioning, TAB & O&M Closeout Binder", disc: "Mechanical", stage: "Package C", rev: "C03 • As-Built Handover", hash: "3a6f7d377343367d7d6cbb7b7f6a3063b88148666df5cae4afac0629cc9e5f95", note: "All 14 equipment warranties, TAB reports & As-Built markups indexed in closeout manifest." }
];

const AUDIT_LOGS = [
  { ts: "2026-12-18 08:15 UTC", portal: "City Portal (Sim)", name: "APX-FMCL-V1-00-DR-A-0101_P03.pdf", kb: "4,820 KB", hash: "e334d598a95e0ae7c586d4786c6af9198d8a5bd267b5bd2d7a73158b955aecff", overlay: "Byte Var: 0.00 KB | Pixel Diff: 0.42%" },
  { ts: "2026-12-18 08:22 UTC", portal: "Procore (Sim)", name: "APX-FMCL-V1-01-DR-S-0204_P02.pdf", kb: "6,145 KB", hash: "b5258f594989900ca0f62a2d9273b95e556c37186fbcac02bf0028aac59b3a33", overlay: "Byte Var: 0.00 KB | Pixel Diff: 1.18%" },
  { ts: "2026-12-17 16:40 UTC", portal: "Procore (Sim)", name: "APX-FMCL-V1-02-SH-M-0310_C01.pdf", kb: "9,310 KB", hash: "518669cc2b417f9b1c39b23941b154f5949dd99bee6b11d05527f8b15ba82b2c", overlay: "Baseline Issue (No Prior Rev)" },
  { ts: "2026-12-17 09:05 UTC", portal: "City Portal (Sim)", name: "APX-FMCL-V1-00-RP-Q-0001_V01.pdf", kb: "2,190 KB", hash: "0baea04785d4cbace1661aded91f260799e544f06878d2c3a6c911ac17a392c5", overlay: "Byte Var: 0.00 KB | Pixel Diff: 0.00%" },
  { ts: "2026-12-16 17:30 UTC", portal: "Archive CDE (Sim)", name: "APX-FMCL-V1-03-DR-E-0412_C02.pdf", kb: "5,490 KB", hash: "5e54682ccd294ac2b104d84a75326dfe9b290d0bc5af5774ec621b6ffb1d8a8c", overlay: "Byte Var: 0.00 KB | Pixel Diff: 0.87%" },
  { ts: "2026-12-16 08:10 UTC", portal: "Archive CDE (Sim)", name: "APX-FMCL-V1-XX-VD-Z-0901_C02.mp4", kb: "148,200 KB", hash: "ecc46b6a2e59554efd64f8cce48e918cd3b23f3d06a0d20e08f31d61948f96c8", overlay: "Clip QR-Z02-MEP Sync • 0.00 KB Drift" }
];

const VIDEO_CLIPS = [
  { cat: "MEP ROUGH-IN", date: "2026-12-16", qr: "QR-Z02-MEP", title: "Level 02 Overhead Duct & Sprinkler Pre-Closure Scan", zone: "Zone B • Gridlines 4–9", desc: "Clip #1 (indexed as APX-FMCL-V1-XX-VD-Z-0901_C02.mp4 in Audit Ledger above); byte-verified against Procore upload.", hash: "ecc46b6a2e59554efd64f8cce48e918cd3b23f3d06a0d20e08f31d61948f96c8" },
  { cat: "ROOFTOP EQUIPMENT", date: "2026-12-15", qr: "QR-RF-RTU1", title: "RTU-01 & RTU-02 Curb Flashing & Vibration Isolator Check", zone: "Roof Level • Sector North", desc: "Clip #2 — Closeout visual evidence linked to HVAC submittal APX-FMCL-V1-02-SH-M-0310.", hash: "d9dbe188f9b6505e6280d18bcc3844306c31bf30db6f4733d8b6cd24f0640538" },
  { cat: "ELECTRICAL ROOM", date: "2026-12-14", qr: "QR-B1-MDP", title: "Main Distribution Panel Clearance & Arc-Flash Labeling", zone: "Basement 01 • Room E-104", desc: "Clip #3 — Final handover walkthrough verifying breaker schedules against C02 single-line diagram.", hash: "5a6571c6a5b0921c6d655f07043347b3bc03fd72b78d8b7930e6af8b3a6195aa" }
];