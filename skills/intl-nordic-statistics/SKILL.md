# Nordic Statistics Database

Browse and search comparable statistics for Denmark, Finland, Iceland, Norway and Sweden.

- **Category:** data
- **Website:** https://www.nordicstatistics.org/
- **API:** https://pxweb.nordicstatistics.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List subject areas

`data.intl_nordic_statisti_pxweb.list` · `GET /api/v1/en/Nordic%20Statistics/` · passed 3/3 live tests, ~1000 ms

Example:

```json
{
  "action": "data.intl_nordic_statisti_pxweb.list",
  "inputs": {}
}
```

### Search tables by word

`data.intl_nordic_statisti_pxweb.search` · `GET /api/v1/en/Nordic%20Statistics` · passed 3/3 live tests, ~807 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |

Example:

```json
{
  "action": "data.intl_nordic_statisti_pxweb.search",
  "inputs": {
    "query": "population"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.nordicstatistics.org.

