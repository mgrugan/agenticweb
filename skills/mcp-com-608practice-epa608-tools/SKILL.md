# 608 Practice

Read-only EPA 608 refrigerant P/T tables, 40 CFR 82.156 evacuation, HFC leak calc & exam facts.

Hosted MCP server `https://608practice.com/api/mcp`, listed in the official MCP registry as `com.608practice/epa608-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Refrigerant P-T lookup** (`tools.epa608_tools_epa608_pt_lookup.search`): Saturation pressure for a temperature, or saturation temperature for a gauge pressure, for 13 refrigerants (R-454B, R-32, R-410A, R-22, R-134a, R-1234yf, R-407C, R-404A, R-290, R-600a, R-123, R-11, R-508B). Also gives the 40 CFR 82.152 pressure class at 104 °F. Blends return liquid (bubble) and vapor (dew) values. With neither temperature_f nor pressure_psig it uses 104 °F. Give one of the two, not both.
- **Required evacuation level** (`tools.epa608_tools_epa608_evacuation_level.get`): The vacuum, pressure or recovery percentage 40 CFR 82.156 requires before an appliance is opened or disposed of: Table 1 by pressure class, charge and recovery machine date, the small appliance (Type I) percentages, and the levels for non-major repairs, oil changes and leaking parts.
- **EPA 608 exam facts** (`tools.epa608_tools_epa608_exam_facts.get`): How the EPA Section 608 technician certification test works: number of questions, passing score, open or closed book, time limit, proctoring, combining types, results, expiry and topics, each with the regulation quote. It does not return practice questions. Leave topic out to get every fact.
