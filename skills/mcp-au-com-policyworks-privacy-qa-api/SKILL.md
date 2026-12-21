# Global Data Privacy Compliance Auditor

Screen websites and policies for data privacy compliance signals.

Hosted MCP server `https://privacy-qa-api.steve-cc1.workers.dev/mcp`, listed in the official MCP registry as `au.com.policyworks/privacy-qa-api`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Audit a privacy policy** (`data.privacy_qa_api_audit_privacy_policy.get`): Screen privacy notice text or HTML for disclosure signals across eight frameworks. Informational screening only. This is not legal advice.
