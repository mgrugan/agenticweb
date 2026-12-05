# Boston 311 (Open311)

List Boston's 311 service types and recent service requests.

- **Category:** government
- **Website:** https://311.boston.gov/open311
- **API:** https://311.boston.gov
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### 311 service types

`government.us_boston_311_item.get` · `GET /open311/v2/services.json` · passed 3/3 live tests, ~133 ms

Example:

```json
{
  "action": "government.us_boston_311_item.get",
  "inputs": {}
}
```

### Recent service requests

`government.us_boston_311_item2.get` · `GET /open311/v2/requests.json` · passed 3/3 live tests, ~163 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page_size` | no | integer | `3` |

Example:

```json
{
  "action": "government.us_boston_311_item2.get",
  "inputs": {
    "page_size": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://311.boston.gov.
Forms found: 4 (3 search).

