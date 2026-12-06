# Wilber Township

The official website of Wilber Township (East Tawas, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://wilbertwpmi.gov
- **API:** https://wilbertwpmi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search everything on the official website of Wilber Township

`government.usgov_wilbertwpmi_search.search` · `GET /search` · passed 3/3 live tests, ~5288 ms

Search all news and pages on the official website of Wilber Township (East Tawas, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"scheduled"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_wilbertwpmi_search.search",
  "inputs": {
    "search": "scheduled",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wilbertwpmi.gov.

## Not used

- `/posts`: failed live test: timeout
- `/pages`: failed live test: HTTP 403

