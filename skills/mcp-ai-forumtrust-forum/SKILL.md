# FORUM

Signed, Merkle-proofed, on-chain-anchored trust records for MCP servers. Verify, do not trust.

Hosted MCP server `https://api.forumtrust.ai/mcp`, listed in the official MCP registry as `ai.forumtrust/forum`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **FORUM scoring method metadata** (`tools.forum_get_method.get`): Return the metadata of the scoring method behind the current FORUM release: method_version, as_of_input_date, record_count, merkle_root, the record hash_recipe and freshness thresholds (the same object as GET /v1/method on the FORUM HTTP API), plus pointers with SHA-256 to the full method document (/v1/method/doc; section 10 holds the verification recipes), the weights file and the release manifest, and the path of the signing keys. The method is public and versioned; weights live in a published config file. What a score is NOT: Not a security guarantee, not a penetration test, not certificati
