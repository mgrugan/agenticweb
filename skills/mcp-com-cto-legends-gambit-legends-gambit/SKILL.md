# Legends Gambit

Pay-per-call Google Maps rank grids and local SEO data for agents. No subscription.

Hosted MCP server `https://gambit.cto-legends.com/mcp`, listed in the official MCP registry as `com.cto-legends.gambit/legends-gambit`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Gambit Onboarding Guide** (`data.legends_gambit_gambit_onboard.get`): Free ($0.00), zero-compute interactive onboarding guide for legends-gambit (works before sign-in). Detects whether the caller needs Google/GitHub sign-in (Step 1), a credit top-up starting at $8 (Step 2), or is ready to run (Step 3), returning trusted HTTPS login/wallet links, Refresh Balance guidance, and a strict A2UI v1.0 surface. Do NOT use to execute paid audits or check async job status (use gambit_quote, gambit_execute, or gambit_status instead).
- **Gambit Knowledge Base** (`data.legends_gambit_gambit_help.get`): Free ($0.00), zero-LLM Gambit Knowledge Base lookup that works before sign-in. Pass a short topic (e.g. 'overview', 'geogrid planner', 'territory sizing NYC', 'radius expansion', 'pricing', 'oauth setup', or 'all') and get the matching playbook sections plus concrete next_steps. Same content as the gambit://playbook resource. Do NOT use to run paid deliverables or read the wallet (use gambit_quote or gambit_balance).
