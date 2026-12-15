# Bloomington, Indiana uReport (Open311)

List the City of Bloomington's service request types and recent requests.

- **Category:** government
- **Website:** https://bloomington.in.gov/crm
- **API:** https://bloomington.in.gov
- **robots.txt:** 57 rules apply, crawl delay 2s
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Service request types

`government.us_bloomington_open3_item.get` · `GET /crm/open311/v2/services.json` · passed 3/3 live tests, ~141 ms

Example:

```json
{
  "action": "government.us_bloomington_open3_item.get",
  "inputs": {}
}
```

### Recent service requests

`government.us_bloomington_open3_item2.get` · `GET /crm/open311/v2/requests.json` · passed 3/3 live tests, ~136 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page_size` | no | integer | `3` |

Example:

```json
{
  "action": "government.us_bloomington_open3_item2.get",
  "inputs": {
    "page_size": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://bloomington.in.gov.
Forms found: 4 (2 search).

