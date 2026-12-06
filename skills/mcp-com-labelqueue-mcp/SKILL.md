# LabelQueue — Avery Label Dimensions, Margin & Bleed Layout Engine

Look up exact Avery & standard sheet label dimensions, pitch, margins & print layout specs.

Hosted MCP server `https://labelqueue.com/api/mcp`, listed in the official MCP registry as `com.labelqueue/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **4x6 Shipping & Direct Thermal Barcode Roll Spec Lookup** (`tools.mcp_lookup_thermal_roll_label_sp.search`): Look up exact dimensions in inches, mm, and dots (at 203 DPI and 300 DPI) for Zebra, Rollo, Dymo 30252/30334, and Brother thermal label rolls.
- **Code-128, UPC-A, EAN-13 & QR Quiet-Zone Spec Checker** (`tools.mcp_check_barcode_symbology_requ.get`): Verify character constraints, check-digit math, minimum X-dimension mil width, and mandatory left/right quiet zones for retail and warehouse barcodes.
