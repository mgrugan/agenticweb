# CVEmber

Tailor your resume to any job, get an ATS score and download the PDF from ChatGPT or Claude.

Hosted MCP server `https://mcp.cvember.com/mcp`, listed in the official MCP registry as `com.cvember/cvember`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get started** (`tools.cvember_get_started.get`): Use this when the person first opens CVEmber, asks what CVEmber can do, or says "CVEmber, menu" or "CVEmber, help". Returns where they are (signed in or not, has a resume, has a tailored version) and the menu. Works signed out. No contact details.
- **List templates** (`tools.cvember_list_templates.get`): Use this when the person asks to see templates or to change how the resume looks. Returns template ids with their format, columns, the roles each suits, and the colour ids. Works signed out.
