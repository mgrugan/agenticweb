# AFMR Discovery

Read AFMR failure modes and discover scoped attestation and lift-evidence contracts.

Hosted MCP server `https://afmr.ai/mcp`, listed in the official MCP registry as `ai.afmr/discovery`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Discover AFMR resources** (`tools.discovery_discover_afmr.get`): Return canonical AFMR specifications, registries, schemas, endpoints, and scope boundaries.
- **Get the reputation-attestation contract** (`tools.discovery_get_reputation_attestation_c.get`): Return the portable attestation, trust-profile, verifier-result, endpoint-registry, and lifecycle contracts.
- **Get the Lift Evidence public-card contract** (`tools.discovery_get_lift_evidence_contract.get`): Return the stable configuration-scoped public-card schema and empty public index; no results are asserted.
