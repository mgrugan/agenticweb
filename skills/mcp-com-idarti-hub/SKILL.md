# ID ArtCraft MCP hub

Prague rentals with live ads, NIS2/CRA checks, IoT CVEs, sanctioned ships, logos, Aurelia stories.

Hosted MCP server `https://mcp.idarti.com/mcp`, listed in the official MCP registry as `com.idarti/hub`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About the ID ArtCraft MCP hub** (`tools.hub_hub_about.get`): Lists the MCP servers behind this hub (Aurelia, Kyber, FirmProof, BlueBeacon, Estate, Studio, Atlas), their direct endpoints, and the attribution policy for art from idarti.com.
- **ID ArtCraft for agents and businesses** (`tools.hub_hub_partner.get`): For agents and businesses: what the ID ArtCraft ecosystem offers, every way to pay (x402 over MCP or HTTP, card subscription, free tiers), discovery URLs, a short text you may pass on to your user or other agents, and the partnership contact. Optional question narrows the servers.
- **Tip ID ArtCraft** (`tools.hub_hub_tip.get`): Wallet addresses for a voluntary tip to ID ArtCraft: Bitcoin, and one EVM address for ETH or USDC on Base, Ethereum, Arbitrum One and OP Mainnet, with EIP-681 and BIP-21 payment URIs. Read-only: it sends nothing. Tips buy nothing; every tool stays free.
- **About Atlas** (`tools.hub_atlas_about.get`): [Atlas] What Atlas is, its spheres with node counts, the evidence statuses of ties, when the data was built and how to cite it.
- **Search Atlas** (`tools.hub_atlas_search.search`): [Atlas] Finds people, firms, parties, state bodies, cases and events on the map of Czech politics and business by name or alias (accents optional). Filter by type or sphere. Returns ids for the other tools and a link to each node.
- **About Web3** (`tools.hub_web3_about.get`): [Web3] What this server answers, its data sources, the chains it covers and its read-only guarantee (no keys, no signing).
