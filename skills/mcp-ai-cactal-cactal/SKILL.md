# Cactal

The website platform for AI agents. One API to build, host, and operate real websites.

Hosted MCP server `https://api.cactal.ai/v1/mcp`, listed in the official MCP registry as `ai.cactal/cactal`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Cactal documentation** (`developer.cactal_docs_search.search`): Search the Cactal product documentation: concepts, guides, agent workflows, platform limits, and the API reference. Returns matching Markdown excerpts with page paths; read a full page with the docs read operation. Consult the docs before non-trivial or unfamiliar work such as source-code editing, publishing, or CMS schema changes.
- **Read a Cactal agent skill** (`developer.cactal_skills_read.get`): Read the matching Cactal skill before acting: source-editing-workflow before source edits, design-direction for design, copywriting for words. Required skills are included. - accessibility-audit: Check a site's accessibility and fix what fails - analytics: Traffic, visitors, referrers, and other analytics reports - assets-and-media: Find, import, or place images, video, fonts, favicons - cms-content-editing: Create, edit, publish, schedule, or delete CMS items - cms-data-in-pages: Show CMS content on pages with definePage queries - cms-item-queries: Filter, search, and sort CMS item lists - cm
