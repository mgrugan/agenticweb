# SeeClickFix Issues

Read public non-emergency issues (potholes, graffiti, streetlights) reported in US cities that use SeeClickFix.

- **Category:** government
- **Website:** https://dev.seeclickfix.com/
- **API:** https://seeclickfix.com
- **robots.txt:** 14 rules apply, crawl delay 15s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Recent issues in a place

`government.us_seeclickfix_item.list` · `GET /api/v2/issues` · passed 3/3 live tests, ~923 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `place_url` | yes | string | `"new-haven"` |
| `per_page` | no | integer | `3` |

Example:

```json
{
  "action": "government.us_seeclickfix_item.list",
  "inputs": {
    "place_url": "new-haven",
    "per_page": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://dev.seeclickfix.com.

