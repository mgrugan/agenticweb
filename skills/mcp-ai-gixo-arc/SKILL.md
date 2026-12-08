# Gixo Arc

Draft proposals, fill RFP requirements from your approved answer library, export Word or PDF.

Hosted MCP server `https://gixo.ai/mcp/arc`, listed in the official MCP registry as `ai.gixo/arc`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Analyze Proposal Draft** (`tools.arc_analyze_proposal_draft.get`): Works without an account. Checks pasted proposal or RFP text with Gixo Arc's rules: section coverage, RFP requirement coverage for at most the first 60 requirements, readiness, undefined acronyms and broken cross-references. The response flags later requirements as not checked. Rule-based checks only: it reads just the pasted text, keeps the draft for this call alone, and leaves plan capacity untouched.
