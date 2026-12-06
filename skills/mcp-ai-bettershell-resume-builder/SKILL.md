# BetterShell Resume Builder

Tailors a resume or CV to a job: a one-page PDF from your own experience, with every change shown.

Hosted MCP server `https://bettershell.ai/mcp`, listed in the official MCP registry as `ai.bettershell/resume-builder`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Review a résumé** (`tools.resume_builder_review_resume.get`): Measures the person's résumé the way BetterShell lays out a page and returns the facts for a review: how much of a page it fills, which jobs have one line, lines with no number or result, lines that open with what they were assigned rather than what they did, lines that run long, missing contact details, and, with a posting, the tools and terms it names that the résumé never does. Use it when the person asks for feedback, a critique or a review of their résumé or CV. It saves nothing. It returns facts; you give the review.
