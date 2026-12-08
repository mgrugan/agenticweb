# Bolduc Logistique

B2B pallet freight in Quebec and Ontario: service areas, indicative estimates and quote requests.

Hosted MCP server `https://mcp.bolduclogistique.ca/mcp`, listed in the official MCP registry as `ca.bolduclogistique/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_services** (`tools.mcp_get_services.get`): Retourne les services de transport B2B offerts (palettes et marchandises) : standard, express et spécialisé. Aucun prix dans cette réponse.
- **track_shipment** (`tools.mcp_track_shipment.get`): Suivi d’expédition. Honnête : aucun suivi en temps réel et aucune position GPS tant que Fleetbase n’est pas en service. Si un identifiant de demande existe, retourne son statut.
