# Blostem FD Sandbox

Create a free Blostem fixed-deposit (FD) sandbox from chat: SMS-verified signup plus test scenarios.

Hosted MCP server `https://mcp.blostem.com/mcp`, listed in the official MCP registry as `com.blostem/fd-sandbox`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Blostem sandbox test data and scenarios** (`tools.fd_sandbox_get_sandbox_test_guide.get`): Returns how to test a Blostem FD sandbox: test mobile numbers (last 3 digits pick the scenario), OTPs, test bank accounts and every scenario per issuer (new/existing customer, KYC failures, payment or booking failures, premature withdrawal) with the screen choices. Call without issuer for the overview and issuer list, or with an issuer for its full scenario table.
