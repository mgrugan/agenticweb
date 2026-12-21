# Candlefish, Inc.

Public facts, signed proofs, prompts, resources, the Sounding, and introductions. No sign-in.

Hosted MCP server `https://candlefish.ai/mcp`, listed in the official MCP registry as `ai.candlefish/public`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company facts** (`tools.public_company_facts.get`): Return the Candlefish dossier: what it is, where, the people named so far, contact, and which key signs what.
- **Instruments** (`tools.public_instruments_list.get`): List the ten instruments the page computes in the browser, in order from the deepest ocean to the Front Range horizon.
- **Inspect optical instrument** (`tools.public_instrument_inspect.get`): Inspect one of the ten browser-computed optical instruments by id, returning its elevation datum, governing equation, Sounding participation, and Descent depth status.
- **Signed manifest** (`tools.public_manifest_get.get`): Return the signed tree head (cf-sth+jwt), the listed documents with their digests, and earlier tree heads.
- **Evaluate public inquiry alignment** (`tools.public_evaluate_fit.get`): Deterministically evaluate alignment with Candlefish, Inc.'s published focus areas (AI permanent capital, long-horizon ownership, enduring operational systems, cryptographic verifiability, and defensive cybersecurity) and return the right public contact route.
- **Sounding test vector** (`tools.public_sounding_test_vector.get`): Return a deterministic public Sounding v2 challenge at difficulty 8 and one valid submission derived from fixed test constants (never accepted by sounding_verify).
