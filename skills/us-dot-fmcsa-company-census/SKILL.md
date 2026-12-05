# US DOT Motor Carrier Census

FMCSA's register of interstate trucking and bus companies: legal name, DBA, address, fleet size, drivers and status by USDOT number.

- **Category:** business
- **Website:** https://data.transportation.gov/Trucking-and-Motorcoaches/Company-Census-File/az4n-8mr2
- **API:** https://data.transportation.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Carrier record by USDOT number

`business.us_dot_fmcsa_company_carriers.get` · `GET /resource/az4n-8mr2.json` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dot_number` | yes | string | `"80321"` |

Example:

```json
{
  "action": "business.us_dot_fmcsa_company_carriers.get",
  "inputs": {
    "dot_number": "80321"
  }
}
```

## Site map

Crawled 3 page(s) on https://data.transportation.gov.
Forms found: 6 (6 search).
OpenSearch: https://data.transportation.gov/opensearch.xml

