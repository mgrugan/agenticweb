# OrbitStudio

Find craters, mountains and landing sites on the Moon, Mars and more to 3D print in OrbitStudio.

Hosted MCP server `https://orbitstudio-api-597899603925.europe-west1.run.app/mcp?via=mcp`, listed in the official MCP registry as `com.orbitstudio3d/orbitstudio`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search OrbitStudio places** (`search.orbitstudio_search_places.search`): Search the named places OrbitStudio can open directly: craters, mountains, valleys, basins and spacecraft landing sites on the Moon and other worlds. Use it when the user names or describes a place to 3D print, or asks what there is on a world. Returns each match's world, coordinates, the size of its box in the app's travel list, a short description and a link that opens the generator at that place.
- **List worlds** (`search.orbitstudio_list_worlds.get`): List the worlds OrbitStudio currently offers, with each world's size, number of known places, default relief, smallest selection and data caveats. Use it when the user asks which planets or moons can be printed.
- **About OrbitStudio** (`search.orbitstudio_get_product_info.get`): Facts about OrbitStudio: what it makes, its two tools and the worlds offered, which steps are free and which are not, a link to the page that lists the plans, and the support address. Use it when the user asks what OrbitStudio is or which parts of it are free.
