# TokenOS dApp Builder

Idea to buildable dApp spec

Hosted MCP server `https://tokenos.ai/api/mcp/apps/dapp-builder`, listed in the official MCP registry as `ai.tokenos/dapp-builder`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recommend AI models** (`tools.dapp_builder_recommend_models.get`): Pick the best, balanced and cheapest frontier models from the live TokenOS roster for a build task, with price multipliers.
- **What TokenOS can build and deploy** (`tools.dapp_builder_tokenos_capabilities.get`): Reference: supported chains, deployment targets, hosting, token launch, agents, payments and credits.
