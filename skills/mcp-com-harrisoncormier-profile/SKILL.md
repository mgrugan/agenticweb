# Harrison Cormier profile

Read-only facts about Harrison Cormier: profile, sourced claims, résumés, search.

Hosted MCP server `https://harrisoncormier.com/mcp`, listed in the official MCP registry as `com.harrisoncormier/profile`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Harrison Cormier's profile** (`search.profile_search.search`): Searches everything published about Harrison Cormier on harrisoncormier.com: website sections, sourced profile claims and the four résumés. Returns matching documents as {id, title, url}; pass an id to fetch for the full text. Every result has a source URL for citation.
- **Get Harrison Cormier's profile** (`search.profile_get_profile.get`): Returns Harrison Cormier's professional profile as published on harrisoncormier.com: summary, experience, education and credentials, awards, projects, volunteering, skills, and links to media coverage, writing, and talks. Use detail='full' for the complete page text. Returns Markdown plus structured JSON (structuredContent, also at /profile.json) in which every claim carries its source URLs.
- **Get all of Harrison Cormier's résumés** (`search.profile_get_resume_all.get`): Returns all four of Harrison Cormier's résumés (full, assurance, mining, graduate) in full, as Markdown, with links to the PDFs, plus structured JSON with a source URL on every entry.
- **Get Harrison Cormier's résumé (full)** (`search.profile_get_resume_full.get`): Returns the complete résumé (two pages) of Harrison Cormier's résumé in full, as Markdown, with a link to the PDF, plus structured JSON with a source URL on every entry.
- **Get Harrison Cormier's résumé (assurance)** (`search.profile_get_resume_assurance.get`): Returns the version for sustainability assurance roles of Harrison Cormier's résumé in full, as Markdown, with a link to the PDF, plus structured JSON with a source URL on every entry.
- **Get Harrison Cormier's résumé (mining)** (`search.profile_get_resume_mining.get`): Returns the version for environment and sustainability roles in mining and heavy industry of Harrison Cormier's résumé in full, as Markdown, with a link to the PDF, plus structured JSON with a source URL on every entry.
