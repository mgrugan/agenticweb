# Elpriset just nu (Sweden electricity prices)

Get hourly electricity spot prices for a Swedish price area on a given day.

- **Category:** finance
- **Website:** https://www.elprisetjustnu.se/elpris-api
- **API:** https://www.elprisetjustnu.se
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Hourly prices for a day and area

`finance.se_elprisetjustnu_electricity.get` · `GET /api/v1/prices/{year}/{dayArea}.json` · passed 3/3 live tests, ~134 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | string | `"2024"` |
| `dayArea` | yes | string | `"06-01_SE3"` |

Example:

```json
{
  "action": "finance.se_elprisetjustnu_electricity.get",
  "inputs": {
    "year": "2024",
    "dayArea": "06-01_SE3"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.elprisetjustnu.se.

