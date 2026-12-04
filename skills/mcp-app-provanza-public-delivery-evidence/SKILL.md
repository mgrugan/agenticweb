# Provanza delivery evidence

Look up public carrier evidence guidance and run a fictional proof-of-delivery demo.

Hosted MCP server `https://provanza.app/mcp`, listed in the official MCP registry as `app.provanza/public-delivery-evidence`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **lookup_carrier_evidence** (`tools.public_delivery_evid_lookup_carrier_evidence.search`): Look up a documented carrier, market, and service example. Returns the issuer, evidence provenance, input requirements, availability guidance, and sources. The directory does not determine whether a particular shipment has proof.
- **run_fictional_pod_demo** (`tools.public_delivery_evid_run_fictional_pod_demo.get`): Replay a fixed fictional batch and return the three outcomes, the public fixture URL, and the marked sample PDF URL. Creates no shipment requests or charges.
