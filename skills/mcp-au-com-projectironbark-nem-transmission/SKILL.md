# Project Ironbark NEM Transmission

Australian NEM grid-connection screening, live flows, N-1 contingencies and scenario comparison.

Hosted MCP server `https://projectironbark.com.au/mcp`, listed in the official MCP registry as `au.com.projectironbark/nem-transmission`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_network** (`tools.nem_transmission_search_network.search`): Search Project Ironbark's NEM transmission network (212 buses, 250 lines across NSW, VIC, QLD, SA, TAS) by name/ID substring, region, voltage (kV), or proximity to lat/lon (km). Read-only.
- **get_live_flows** (`tools.nem_transmission_get_live_flows.get`): Fetch the latest live AEMO NEMWEB interconnector comparison (NSW-QLD, VIC-NSW, VIC-SA, TAS-VIC), top 15 most loaded transmission lines (N-0 and N-1 % loading), regional generation/demand (MW), and an EPA-branded comparison graphic. Read-only.
- **run_n1_contingency** (`tools.nem_transmission_run_n1_contingency.get`): Run either a single specified transmission line outage (outageLineId) or a regional N-1 thermal contingency sweep across a NEM scenario, returning worst contingencies, overloaded lines, minimum N-1 margins (%), and an EPA-branded contingency bar chart. Read-only.
- **compare_scenarios** (`tools.nem_transmission_compare_scenarios.get`): Compare transmission flows, congestion counts, 9-test engineering validation verdicts between two NEM scenarios (e.g. base-2026 vs isp-2050 or epa-2050), and return an EPA-branded comparison bar chart. Read-only.
- **get_data_provenance** (`tools.nem_transmission_get_data_provenance.get`): Return Project Ironbark's linearised AC power-flow solver architecture, bus/line counts, rating confidence breakdown (High/Medium/Low & average score), live AEMO SCADA calibration, and historical back-test metrics. Read-only.
