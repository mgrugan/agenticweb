# AR-15 Build Bench

Plan AR-15 builds: search parts, check fit, price a build, factory rifle upgrades, deer rules

Hosted MCP server `https://arbuildbench.com/mcp`, listed in the official MCP registry as `com.arbuildbench/build-bench`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List part categories** (`shopping.build_bench_list_categories.get`): List the part categories an AR-15 build is made of, which are required, and the build purposes and budget levels the bench knows.
- **Search AR-15 parts** (`shopping.build_bench_search_parts.search`): Search the AR-15 Build Bench catalog of 316 commercially sold parts with prices, weights and specs. Returns part ids to use with check_build.
- **Find AR-15 optics by spec** (`shopping.build_bench_find_optics.search`): Find red dots, holographic sights, prism sights and low-power scopes for an AR-15 by type, price, weight, battery life and night-vision support. Returns full specs (reticle, battery, battery life, brightness settings, water resistance, eye relief, field of view, focal plane) with the page each was read from, and store links.
- **Upgrades for a factory AR-15** (`shopping.build_bench_factory_rifle_upgrades.get`): For someone who owns a factory AR-15: its as-shipped specs with source, the upgrades worth making in order, and fit-checked part picks at three prices. Call with no rifle to list the rifles covered.
