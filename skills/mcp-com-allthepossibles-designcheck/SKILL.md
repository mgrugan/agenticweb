# Design Check

Scores whether a page reads as AI-generated and names the tells to fix.

Hosted MCP server `https://designcheck.allthepossibles.com/mcp`, listed in the official MCP registry as `com.allthepossibles/designcheck`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check copy** (`tools.designcheck_check_copy.get`): Check marketing or outreach copy (an email, a landing-page draft, a pitch, a social post) for the tells that make it read as AI-generated: cliché vocabulary (delve, unlock, empower, seamlessly integrate, etc.), negative-parallel framing ("not just X, but Y"), hedge words, heavy em-dash use, and diagnosing a problem with no fix in the same breath. No page or markup needed, just the text. Call this before sending copy to a human.
