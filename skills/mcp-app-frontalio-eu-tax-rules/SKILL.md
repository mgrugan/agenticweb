# Frontalio EU & Swiss Cross-Border Tax Rules

Deterministic CH/LU telework, 26 cantonal holidays, UK SRT, US states, EU WFA & Schengen 90/180.

Hosted MCP server `https://frontalio.app/api/mcp`, listed in the official MCP registry as `app.frontalio/eu-tax-rules`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Bilateral Cross-Border Tax & Telework Rule** (`tools.eu_tax_rules_get_corridor_rule.get`): Returns the exact bilateral cross-border tax telework/non-return threshold, mission sub-cap, half-day counting rule, part-time pro-rating rule, Swiss 1983 cantonal regime, EU/EFTA A1 social-security thresholds, and official government sources for any supported CH or LU corridor.
- **Calculate Annual Cross-Border Telework Budget** (`tools.eu_tax_rules_calculate_telework_budget.get`): Computes exact annual working days (accounting for cantonal/Luxembourg weekday public holidays, vacation/PTO, and FTE work percentage), statutory telework or non-return day allowance, remaining budget, safe weekly WFH cadence, and EU/EFTA A1 social-security thresholds.
- **Simulate Year-End Telework & A1 Projection** (`tools.eu_tax_rules_simulate_year_end.get`): Projects remaining calendar workdays (excluding weekends, bundled cantonal/Luxembourg public holidays, and planned vacation) from year-to-date WFH days and weekly WFH pace to forecast year-end consumption, exact breach date if exceeded, EU/EFTA A1 25%/50% status, and maximum safe weekly WFH cadence.
- **List Statutory Public Holidays (26 Swiss Cantons & Luxembourg)** (`tools.eu_tax_rules_list_public_holidays.get`): Computes the exact list of statutory public holidays for any of the 26 Swiss cantons or Luxembourg in any Gregorian year using the deterministic Meeus/Jones/Butcher Easter algorithm, including weekday vs weekend breakdown.
- **Optimize Cross-Border Bridge Days & Denominator-Shift Impact** (`tools.eu_tax_rules_optimize_bridge_days.get`): Computes optimal PTO bridge days and multi-holiday super-bridges for any of the 26 Swiss cantons or Luxembourg (2025–2030), AND quantifies the exact worked-day denominator shift on percentage telework limits (FR-CH 40%, IT-CH 25%) vs fixed-day caps (LU 34d, DE-CH 60d) and EU A1 thresholds.
- **Evaluate UK Statutory Residence Test (HMRC RDR3)** (`tools.eu_tax_rules_check_uk_srt.get`): Runs the deterministic HMRC RDR3 Statutory Residence Test (Automatic Overseas Tests, Automatic UK Tests, and Arriver/Leaver Sufficient Ties matrix across 1–5 UK ties) and returns residency status plus remaining safe UK midnight days.
