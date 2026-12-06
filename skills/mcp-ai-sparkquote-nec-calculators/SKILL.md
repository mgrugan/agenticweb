# SparkQuote NEC calculators

NEC 2023 electrical calculators: wire size, ampacity, voltage drop, conduit fill, box fill, load.

Hosted MCP server `https://sparkquote.ai/mcp`, listed in the official MCP registry as `ai.sparkquote/nec-calculators`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Wire size calculator** (`tools.nec_calculators_wire_size.get`): Minimum conductor size for a circuit: NEC Table 310.16 ampacity at the termination temperature rating, the 240.4(D) small-conductor limits, voltage drop over the run, and the Table 250.122 equipment grounding conductor, increased in proportion under 250.122(B) when voltage drop upsizes the conductors.
- **Voltage drop calculator** (`tools.nec_calculators_voltage_drop.get`): Voltage drop for a given conductor size, current and one-way length, single- or three-phase, from NEC Chapter 9 Table 8 circular mils (VD = 2·K·I·L / CM, or √3 for three-phase).
- **Watts to amps calculator** (`tools.nec_calculators_watts_to_amps.get`): Current drawn by a load in watts at a voltage and power factor, single- or three-phase, plus the 125% continuous-load value.
- **Conduit fill calculator** (`tools.nec_calculators_conduit_fill.get`): Percent fill and maximum number of THHN/THWN-2 conductors of one size in EMT or PVC Schedule 40, from NEC Chapter 9 Tables 1, 4 and 5.
- **Box fill calculator** (`tools.nec_calculators_box_fill.get`): Minimum outlet box volume from NEC 314.16(B): conductor, device (2 each), clamp and grounding allowances times the Table 314.16(B) volume for the largest conductor.
- **Residential load calculator (NEC 220.82)** (`tools.nec_calculators_load_calculator.get`): Dwelling service load by the NEC 220.82 optional method: 3 VA/ft² lighting, small-appliance and laundry circuits, fixed appliances, demand factor, heating or cooling, and the minimum standard service size. Leave an appliance out to count it as 0 VA.
