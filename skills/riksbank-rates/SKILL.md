# Sveriges Riksbank Rates

Official Swedish interest rates and krona exchange rates from Sveriges Riksbank, the central bank of Sweden.

- **Category:** finance
- **Website:** https://developer.api.riksbank.se/api-details#api=swea-api
- **API:** https://api.riksbank.se
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest value of a series

`finance.riksbank_rates_series.get` · `GET /swea/v1/Observations/Latest/{seriesId}` · passed 3/3 live tests, ~147 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `seriesId` | yes | string | `"SEKUSDPMI"` |

Example:

```json
{
  "action": "finance.riksbank_rates_series.get",
  "inputs": {
    "seriesId": "SEKUSDPMI"
  }
}
```

## Site map

Crawled 3 page(s) on https://developer.api.riksbank.se.

## Not used

- `/swea/v1/Observations/{seriesId}/{from}/{to}`: needs too many specific identifiers
- `/swea/v1/Series/{seriesId}`: failed live test: HTTP 429

