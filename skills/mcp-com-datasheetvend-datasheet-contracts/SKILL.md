# DatasheetVend

Turn datasheets into source-backed JSON contracts, pinout matrices, and KiCad CAD for AI agents.

Hosted MCP server `https://datasheetvend.com/api/mcp`, listed in the official MCP registry as `com.datasheetvend/datasheet-contracts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Document Map usage instructions** (`tools.datasheet_contracts_datasheetvend_read_document.get`): Return the versioned usage instructions for Document Map consumers: the binding rule (SHA-256 + physical pages), field semantics, the dominant_form action table, and the measured routing discipline. Call once per session before working with maps from datasheetvend_extract_document_map; do not call repeatedly — the text is static per contract version.
- **Search the component library** (`tools.datasheet_contracts_datasheetvend_search_compone.search`): Search DatasheetVend's component library: parts from dozens of manufacturers whose manufacturer datasheet DatasheetVend stores. Search by part number, vendor, package, architecture or application words (for example 'STM32 QFN', 'ESP32', 'BLE wearable', 'Cortex-M4'), optionally filtered by vendor, package family, category, pin range or Verified Pack. Each result gives the part page, the stored datasheet PDF (often a family datasheet covering several ordering codes), the manufacturer's own URL when known, whether a curated Verified Pack exists, and the address of the part-pack manifest (a lookup
- **List the hardware intelligence modules** (`tools.datasheet_contracts_datasheetvend_list_hardware.get`): List all available hardware extraction modules supported by DatasheetVend (KiCad footprints/symbols, Universal Pinout, Thermal Limits, Absolute Maximum Ratings, Timing Characteristics, Logic Levels, Register Maps, Decoupling Passive BOM, Part Number Decoders, etc.).
