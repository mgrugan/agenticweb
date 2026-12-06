# NIST Public Data Repository

Search datasets, reference data and software published by the US National Institute of Standards and Technology.

- **Category:** science
- **Website:** https://data.nist.gov/sdp/
- **API:** https://data.nist.gov
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search NIST datasets

`science.us_nist_data_reposit_standards.list` · `GET /rmm/records` · passed 3/3 live tests, ~70 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `searchphrase` | yes | string | `"battery"` |
| `size` | yes | integer | `1` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "science.us_nist_data_reposit_standards.list",
  "inputs": {
    "searchphrase": "battery",
    "size": 1
  }
}
```

## Site map

Crawled 1 page(s) on https://data.nist.gov.

