# ContainerMath CBM

Cargo load plans, CBM, pallets per container or trailer, and container dimensions.

Hosted MCP server `https://mcp.containermath.com`, listed in the official MCP registry as `com.containermath/cbm`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Container & Vehicle Dimensions** (`tools.cbm_get_container_dimensions.get`): Interior dimensions, volume, floor area and maximum payload for 47 shipping containers, truck trailers, rail wagons and air ULDs. Use this when someone asks for the internal or interior dimensions, cubic capacity, floor area, payload or weight limit of a container or trailer — 20ft, 40ft, 40ft High Cube, 45ft, reefer, open top, flat rack, 53ft dry van, curtainsider, boxcar, LD-3, PMC and more. Called with no arguments (optionally filtered by mode) it lists the whole catalog with the slug for each vessel.
