# CEPALSTAT (Latin America and the Caribbean)

UN ECLAC statistics for Latin American and Caribbean countries: prices, exchange rates, public finance and national accounts by indicator.

- **Category:** data
- **Website:** https://statistics.cepal.org/portal/cepalstat/open-data.html
- **API:** https://api-cepalstat.cepal.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Data for an indicator

`data.cepalstat_latin_amer_indicators.get` · `GET /cepalstat/api/v1/indicator/{indicator}/data` · passed 3/3 live tests, ~2142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `indicator` | yes | integer | `2204` |
| `lang` | yes | string | `"en"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "data.cepalstat_latin_amer_indicators.get",
  "inputs": {
    "indicator": 2204,
    "lang": "en",
    "format": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://statistics.cepal.org.

