# Traxer Powersports Intelligence MCP (Zero-Auth)

5-category BuyCheck, diagnostics, OEM fluids, recalls & UTV laws (UTV/ATV/MX/Sled/PWC, 6 tools).

Hosted MCP server `https://www.traxer.ai/api/public/mcp`, listed in the official MCP registry as `ai.traxer/powersports-public-mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lookup Free OEM Powersports Fluid Specs** (`tools.powersports_public_m_lookup_public_fluid_specs.search`): Search verified free OEM ATV, UTV, and 2026 Polaris Snowmobile fluid configs (filterable by vehicleType) or fetch exact fluid capacities/grades by configId or year+make+model. Dirt Bike, Watercraft (PWC), and unverified configs fail closed.
- **Decode Curated OEM ATV/UTV Fault Codes** (`tools.powersports_public_m_decode_powersports_fault_cod.get`): Decodes 42 curated ATV/UTV OEM fault codes (Polaris, Can-Am, Honda, Yamaha, Kawasaki) with severity ('stop'|'limp'|'check') and first checks.
