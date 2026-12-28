# LabelPDF Remote MCP Server

Free, zero-auth label specs (mm/pt), GS1/FNSKU check-digit validator, and verified deep links.

Hosted MCP server `https://labelpdf.app/api/mcp`, listed in the official MCP registry as `app.labelpdf/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Label Sheet & Thermal Templates** (`tools.mcp_list_label_sheet_templates.get`): Browse or filter all label sheet and direct thermal roll templates supported by LabelPDF (US Letter Avery-compatible, ISO A4, and thermal rolls). Returns template IDs, paper standards, rows/columns, single-label dimensions in mm and inches, use cases, and direct tool URLs.
