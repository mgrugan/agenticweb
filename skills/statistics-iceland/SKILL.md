# Statistics Iceland

Search Iceland's official statistics for population tables and browse the subject databases.

- **Category:** government
- **Website:** https://statice.is/
- **API:** https://px.hagstofa.is
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search tables in a subject database

`government.statistics_iceland_statistics.search` · `GET /pxen/api/v1/en/{database}` · passed 3/3 live tests, ~155 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `database` | yes | string | `"Ibuar"` |
| `query` | yes | string | `"population"` |

Example:

```json
{
  "action": "government.statistics_iceland_statistics.search",
  "inputs": {
    "database": "Ibuar",
    "query": "population"
  }
}
```

## Site map

Crawled 3 page(s) on https://statice.is.

