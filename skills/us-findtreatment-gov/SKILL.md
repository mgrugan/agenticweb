# FindTreatment.gov (SAMHSA)

Find substance-use and mental-health treatment facilities near a US location.

- **Category:** health
- **Website:** https://findtreatment.gov/locator
- **API:** https://findtreatment.gov
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Treatment facilities near a point

`health.us_findtreatment_treatment.get` · `GET /locator/exportsAsJson/v2` · passed 3/3 live tests, ~421 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sAddr` | yes | string | `"38.9,-77.03"` |
| `sType` | yes | string | `"SA"` |
| `pageSize` | no | integer | `3` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "health.us_findtreatment_treatment.get",
  "inputs": {
    "sAddr": "38.9,-77.03",
    "sType": "SA",
    "pageSize": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://findtreatment.gov.

