# Skrypt Health

AI front-desk team for dental, vet, medical and pharmacy clinics: what it does, prices, PMS fit.

Hosted MCP server `https://skrypthealth.ai/api/mcp`, listed in the official MCP registry as `ai.skrypthealth/connector`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What Skrypt Health does for a clinic type** (`tools.connector_explain_for_clinic_type.get`): Describes what Skrypt Health's AI front-desk team handles for one kind of practice (dental, veterinary, medical or pharmacy): the calls and tasks it covers, the practice systems the public page lists, plan shape, compliance and how to start.
- **Current Skrypt Health prices** (`tools.connector_get_pricing.get`): Current Skrypt Health plans and monthly prices for the United States or Canada, read live from the same source the checkout charges, with the quarterly and annual per-month figures and the free tier.
