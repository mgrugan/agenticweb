# LegalAI MCP

Forbered saken din i chatten og bestill en skriftlig vurdering fra en norsk advokat hos Legalis.

Hosted MCP server `https://mcp.legalai.as/mcp`, listed in the official MCP registry as `as.legalai/legalai-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Om LegalAI** (`tools.legalai_mcp_get_service_info.get`): Viser hva tjenesten tilbyr og om det er åpent for bestilling.
- **Pris og gjennomgang** (`tools.legalai_mcp_get_review_process.get`): Viser pris, hva advokaten vurderer, og hvordan kunden kan ta kontakt.
- **Forbered et saksutkast** (`tools.legalai_mcp_prepare_review.get`): Gir informasjon om hvordan kunden kan lage et saksutkast. Tar ikke imot saksopplysninger.
