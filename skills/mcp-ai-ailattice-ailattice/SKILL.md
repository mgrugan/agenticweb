# AI Lattice: AI Power & Supply Chain Map

Who controls AI: chips, power, supply chains, users, geopolitics and alignment chokepoints.

Hosted MCP server `https://ailattice.ai/mcp`, listed in the official MCP registry as `ai.ailattice/ailattice`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get chokepoints** (`places.ailattice_al_chokepoints_get.get`): AI chokepoints and bottlenecks: the 12 places the AI build-out can be held up, including advanced packaging (CoWoS), high-bandwidth memory, leading-edge chipmaking, EUV lithography, gas turbines, grid connections, transformers and nuclear power. Shows who controls each, with sourced evidence and exmxc interpretation kept separate. Filter by force (compute, energy, interface, alignment) or status.
- **Get 2026 changes** (`places.ailattice_al_changes_get.get`): 2026 AI supply chain change log: dated, sourced events that changed who depends on whom in the AI economy this year, such as deals, export rules, capacity and supply shifts. Filter by date.
- **Get AI money sources, uses and flows** (`places.ailattice_al_money_get.get`): AI financing and capital flows: where an AI company's money comes from and where it goes (equity rounds, compute contracts, GPU and chip purchases, loans, bonds, private credit), its spending commitments, and circular deals where money returns to the payer. With no query, the full AI money ledger. loops_only=true returns only circular flows.
- **Get AI power sites, deals and supply** (`places.ailattice_al_power_get.get`): AI data center power: data-center sites with planned and running gigawatts and where their electricity comes from, chip and cloud deals sized in gigawatts (never added to sites), and power supply deals tied to AI buyers (natural gas, nuclear, solar, fuel cells). With a query, only rows involving that company.
