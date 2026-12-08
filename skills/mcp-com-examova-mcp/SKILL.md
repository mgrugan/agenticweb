# Examova — Exam Prep

Exam facts, outlines, pricing, study guides and sample questions for CIPS L4, PMP and PRINCE2.

Hosted MCP server `https://examova.com/api/mcp`, listed in the official MCP registry as `com.examova/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Certifications** (`tools.mcp_list_certifications.get`): List the professional certifications Examova prepares learners for (CIPS Level 4, PMP, PRINCE2 7 Foundation) with provider, edition and links. Call this first to see what is available.
- **Search Study Guides** (`tools.mcp_search_guides.search`): Search Examova's free public study guides and exam-tip articles (blog). Returns titles, summaries and links; use get_guide to read one in full.
- **Get CIPS Exam Schedule** (`tools.mcp_get_exam_schedule.get`): CIPS Level 4 exam sessions (2026-2027): booking windows, objective and written exam dates, and results dates, plus the next upcoming session. Dates are set by CIPS and can change; confirm on the CIPS website before booking.
- **Get Pricing** (`tools.mcp_get_pricing.get`): Examova plans: what the free tier includes and the Pro prices (USD, billed per certification), trial and cancellation terms.
- **Compare Certifications** (`tools.mcp_compare_certifications.get`): Compare certifications side by side (provider, edition, exam format and pass mark where the issuer publishes one). Pass slugs, or omit to compare all. Verify high-stakes facts with the issuer.
- **Search Examova** (`tools.mcp_search_site.search`): Search everything public on Examova at once: certifications, modules and study guides. Returns typed results with URLs. Good first call when the user's topic is vague.
