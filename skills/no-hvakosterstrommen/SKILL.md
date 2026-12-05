# Hva koster strømmen (Norway electricity prices)

Get hourly electricity spot prices for a Norwegian price area on a given day.

- **Category:** finance
- **Website:** https://www.hvakosterstrommen.no/strompris-api
- **API:** https://www.hvakosterstrommen.no
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Hourly prices for a day and area

`finance.no_hvakosterstrommen_electricity.get` · `GET /api/v1/prices/{year}/{dayArea}.json` · passed 3/3 live tests, ~702 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | string | `"2024"` |
| `dayArea` | yes | string | `"06-01_NO1"` |

Example:

```json
{
  "action": "finance.no_hvakosterstrommen_electricity.get",
  "inputs": {
    "year": "2024",
    "dayArea": "06-01_NO1"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.hvakosterstrommen.no.
Forms found: 2 (0 search).

