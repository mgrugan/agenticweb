# Aurion Nebula Connect

Evaluate agent consequence control and verifiable evidence with read-only reference tools.

Hosted MCP server `https://aurionnebula.com/api/connect`, listed in the official MCP registry as `com.aurionnebula/connect`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_capabilities** (`tools.connect_get_capabilities.get`): Return bundled public capability metadata; no live availability claim.
- **get_evaluation_entry** (`tools.connect_get_evaluation_entry.get`): Return the bundled public reference evaluation manifest and limitations.
- **evaluate_reference** (`tools.connect_evaluate_reference.get`): Run bundled, bounded reference vectors only; not native VCC or SVA.
- **get_signed_evidence_manifest** (`tools.connect_get_signed_evidence_manifest.get`): Return the public signed prefix manifest; does not establish event truth.
