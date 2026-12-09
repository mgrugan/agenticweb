# Govseer

Product compliance checks: EU CLP labels, green claims, Amazon claims, CPSC labs and HTS, US DOT

Hosted MCP server `https://govseer-api-823928849037.europe-west1.run.app/mcp`, listed in the official MCP registry as `com.govseer/compliance`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check an EU CLP hazard label** (`shopping.compliance_check_clp_label.get`): Checks the label elements of a hazardous chemical product (signal word, GHS pictograms, H/EUH and P statement codes, product identifier, "Contains" line) against the EU CLP Regulation (EC) No 1272/2008: required elements, pictograms and signal word each hazard statement calls for, precedence rules, the number of P statements, unknown codes. Each finding cites its article. Give the codes as printed on the label or in section 2 of the safety data sheet.
- **Scan product text for EU green claims** (`shopping.compliance_scan_green_claims.get`): Scans product page or advert text for environmental claims the EU bans since 27 September 2026 (Directive (EU) 2024/825: generic claims such as "eco-friendly" without recognised excellence, climate-neutral claims based on offsetting) and, for hazardous products, statements CLP keeps off labels and online offers ("non-toxic", "harmless"…). Matches the official examples in the EU languages; each finding cites its source.
- **Rule changes ahead** (`shopping.compliance_upcoming_rules.get`): Coming and recent changes to EU CLP, OSHA HCS, WHMIS, Quebec French-language, CPSC eFiling and Amazon dangerous-goods rules, each with its date, state (pending, upcoming, since) and the official source it was checked against.
