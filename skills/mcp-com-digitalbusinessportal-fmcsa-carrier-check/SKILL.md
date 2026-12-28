# FMCSA Carrier Authority and Insurance Check

FMCSA carrier authority, insurance and BOC-3 check by USDOT or MC, plus 2027 UCR fee estimates.

Hosted MCP server `https://digitalbusinessportal.com/mcp/fmcsa`, listed in the official MCP registry as `com.digitalbusinessportal/fmcsa-carrier-check`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate the 2027 UCR Fee** (`tools.fmcsa_carrier_check_estimate_ucr_2027_fee.get`): Free estimate of the 2027 Unified Carrier Registration (UCR) fee from the published fee table (49 CFR 367.50): give the number of commercial motor vehicles and the role. 0-2 vehicles $55, 3-5 $167, 6-20 $333, 21-100 $1,163, 101-1,000 $5,548, 1,001 or more $54,165; a broker or leasing company $55. Count trucks and other power units only; trailers do not count. Free, up to 300 requests per hour. No lookup and no charge. Pay and register at ucr.gov.
