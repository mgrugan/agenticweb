# Nobel Prize

Every Nobel Prize and laureate: who won, when, and why.

- **Category:** education
- **Website:** https://www.nobelprize.org/about/developer-zone-2/
- **API:** https://api.nobelprize.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Nobel Prizes for a year and category

`education.nobel_prizes_prizes.list` · `GET /2.1/nobelPrizes` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `nobelPrizeYear` | no | integer |  |
| `nobelPrizeCategory` | no | string |  |

Example:

```json
{
  "action": "education.nobel_prizes_prizes.list",
  "inputs": {}
}
```

### Nobel laureates by year or name

`education.nobel_prizes_laureates.list` · `GET /2.1/laureates` · passed 3/3 live tests, ~339 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `nobelPrizeYear` | no | integer |  |
| `name` | no | string |  |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "education.nobel_prizes_laureates.list",
  "inputs": {
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.nobelprize.org.
Forms found: 6 (3 search).

