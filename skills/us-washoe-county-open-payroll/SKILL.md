# Washoe County Open Payroll

Washoe County, Nevada payroll by department and position: salaries, benefits and totals per year.

- **Category:** government
- **Website:** https://washoe.data.socrata.com/
- **API:** https://washoe.data.socrata.com
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Payroll rows for a department

`government.us_washoe_county_ope_payroll.get` · `GET /resource/jymj-4btn.json` · passed 3/3 live tests, ~271 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `department` | yes | string | `"Accr Benefits-OPEB"` |
| `year` | yes | string | `"2023"` |

Example:

```json
{
  "action": "government.us_washoe_county_ope_payroll.get",
  "inputs": {
    "department": "Accr Benefits-OPEB",
    "year": "2023"
  }
}
```

## Site map

Crawled 2 page(s) on https://washoe.data.socrata.com.
Forms found: 4 (4 search).
OpenSearch: https://washoe.data.socrata.com/opensearch.xml

