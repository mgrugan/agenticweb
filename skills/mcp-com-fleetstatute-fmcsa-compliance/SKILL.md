# FleetStatute: Live FMCSA Motus, Broker Bond, IFTA & X-Date Radar

Live FMCSA USDOT/MC checks, $75k BMC-84 broker bonds, BMC-91X insurer velocity, X-Dates & IFTA/UCR.

Hosted MCP server `https://fleetstatute.com/api/mcp`, listed in the official MCP registry as `com.fleetstatute/fmcsa-compliance`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_fmcsa_revoked_elds** (`tools.fmcsa_compliance_search_fmcsa_revoked_elds.search`): Search a dated copy of the full FMCSA revoked ELD list by device name, model, provider or ELD identifier. IDs are not always unique, so match name and model. No match does not mean the device is registered.
- **get_daily_motus_timeseries** (`tools.fmcsa_compliance_get_daily_motus_timeseries.get`): Fetch daily U.S. DOT FMCSA Motus operating authority grant velocity, involuntary Form BMC-35 insurance suspensions, BOC-3 lapses, and entity-level Form BMC-91X underwriter filing counts archived in FleetStatute D1.
- **calculate_dot_hos_recap_and_eta** (`tools.fmcsa_compliance_calculate_dot_hos_recap_and.get`): Calculate FMCSA 49 CFR § 395.3 70-hour/8-day (or 60-hr/7-day) HOS midnight recap hours, DOT-legal trip transit ETA with mandatory 30-minute breaks & 10-hour resets, and shipper detention billing.
- **get_underwriter_policy_velocity** (`tools.fmcsa_compliance_get_underwriter_policy_veloc.get`): Query longitudinal U.S. DOT Form BMC-91X commercial truck underwriter filing velocity and insurer-level daily activity archived in FleetStatute D1. Free unauthenticated calls return latest snapshot summary; Bearer fs_live_* key unlocks full 365-day longitudinal policy-velocity series.
- **check_bmc84_7day_distress** (`tools.fmcsa_compliance_check_bmc84_7day_distress.get`): Evaluate 49 CFR § 387.307 (enforced Jan. 16, 2026) 7-business-day freight broker $75,000 BMC-84 surety bond / BMC-85 trust replenishment countdown and authority-suspension risk, plus recent archived daily bond-distress events (with Bearer fs_live_* key).
