# ApexLaz — ISO 19650-2 Workflow Alignment & Zero-Server-Upload CDE Portfolio

Interactive portfolio work sample demonstrating an audit-ready, cryptographically tamper-evident document verification UI for AECO project controls.

## Key Highlights
- **Zero-Server-Upload Architecture:** Client-side WebCrypto SHA-256 hashing computes file digests locally in the browser without uploading client drawings.
- **Dual-Portal Engine Split (4 + 3):**
  - **Client / Owner Portal (4 Engines):** Dual-Payload QR Stamping, 180 DPI Red/Blue Pixel Diff, ISO 19650-2 Metadata Validator, and 2-Stream Byte-Parity Verifier.
  - **Contractor Portal (3 Engines):** Pre-submittal batch intake, contractor markup staging, and internal transmittal prep.
- **3-Layer Jobsite Proof:** Byte-level SHA-256 (`0.00 KB` drift), 180 DPI Raster Diff (visual/flattened delta), and Hybrid Dual-Payload QR (offline payload integrity + online MDR currency check).

## Deployment
Static zero-backend bundle (`index.html`, `apexlaz-public.css`, `pub-data-portfolio.js`, `apexlaz-public-3tab.js`). Deploy directly to **GitHub Pages**, **Vercel**, or **Netlify**.