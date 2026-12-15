# Nöbetçi Eczane

Türkiye'de bugün ve yarın nöbetçi eczaneler. On-duty pharmacies in Turkey by city or location.

Hosted MCP server `https://mcp.nobetcieczane.biz/mcp`, listed in the official MCP registry as `biz.nobetcieczane/nobetci-eczane`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **En yakın nöbetçi eczane / Nearest on-duty pharmacy** (`places.nobetci_eczane_en_yakin_nobetci_eczane.get`): Bir konuma en yakın nöbetçi eczaneleri kuş uçuşu uzaklık, yürüme ve araç süresiyle verir. Finds the on-duty (after-hours) pharmacies nearest to a point in Turkey, with straight-line distance and walking/driving estimates. Use it when the user's coordinates are known; otherwise use nobetci_eczaneler with a district.
