# Infinite Option

Manufacturing from CAD files: processes, materials, part templates, links to CAD builder and quote.

Hosted MCP server `https://api.infinite-option.com/v1/mcp`, listed in the official MCP registry as `com.infinite-option/builder`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Verfahren und Materialien** (`tools.builder_list_services.get`): Lists what Infinite Option (infinite-option.com, Germany) manufactures from a customer CAD file: processes (3D printing, CNC, sheet metal) with the materials currently offered, accepted file formats, and where to get a price. Read-only.
- **Fertige Bauteile im Infinite CAD Builder** (`tools.builder_list_part_templates.get`): Lists the ready-made parametric parts of the Infinite CAD Builder (a CAD program that runs in the browser), with their adjustable dimensions and a link that opens each part in the builder. Read-only.
- **Link in den Infinite CAD Builder** (`tools.builder_get_builder_link.get`): Returns a link that opens the Infinite CAD Builder in the browser: empty, with a ready-made part (template), with one of its tools, or with a sentence already filled into its "Text zu 3D" input (the user still has to confirm it; nothing is executed by the link). Use at most one of template, tool, text. With template you may add values (dimensions from list_part_templates, within their limits) so the part opens with these dimensions already filled in. Read-only, creates nothing.
- **Link zum Preisrechner** (`tools.builder_get_price_link.get`): Returns the link where a customer uploads a CAD file (STEP, STL, 3MF, DXF) to see prices and order online, plus the steps. This server does not calculate prices itself. Read-only.
