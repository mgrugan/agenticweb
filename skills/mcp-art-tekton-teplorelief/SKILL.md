# Теплорельеф — радиаторы отопления

Steel tubular radiators on sale in Russia: choice by place and room, heat output, prices, links

Hosted MCP server `https://tekton.art/mcp`, listed in the official MCP registry as `art.tekton/teplorelief`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find radiators** (`places.teplorelief_find_radiators.search`): Finds steel tubular radiators on sale at the shop by the place, the room or the heat needed. Returns each size with its height and width, heat output, the room it heats, price in rubles, and a link to its page. When no single radiator is enough, returns the warmest that fit and how many of them it takes.
- **Heat a room needs** (`places.teplorelief_room_heat.get`): Counts how many watts a room needs by the shop’s calculator: 41 W per cubic metre, with corrections for windows, outer walls, the floor and panoramic glazing. An estimate for choosing a radiator, not a heat-loss design.
