# Siteprint examples

Website designs as DESIGN.md: real Siteprint exports of Linear, Stripe, Ramp and Cal.com.

Hosted MCP server `https://siteprint.app/api/mcp`, listed in the official MCP registry as `app.siteprint/examples`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What Siteprint is and costs** (`tools.examples_about_siteprint.get`): Siteprint's two products (the web app in any browser and the Safari extension for Mac), what each does, and their pricing.
- **List example designs** (`tools.examples_list_example_designs.get`): Real Siteprint scans of four public sites, each with the original page a coding agent built from it. Returns ids for get_example_design.
- **Get an example DESIGN.md** (`tools.examples_get_example_design.get`): The DESIGN.md Siteprint exported from one example scan: exact colours, type, spacing, corners and layout as a design direction for new UI.
- **Set up Siteprint for a coding agent** (`tools.examples_get_setup.get`): How to connect the person's own Siteprint designs to Claude Code, Cursor, Codex or another client: the web app's remote server with a key, or the Safari extension's local server.
