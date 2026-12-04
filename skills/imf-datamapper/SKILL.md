# IMF DataMapper

The International Monetary Fund's World Economic Outlook figures and forecasts: GDP growth, inflation, debt and more for every country, by year.

- **Category:** finance
- **Website:** https://www.imf.org/external/datamapper/api/help
- **API:** https://www.imf.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of available indicators

`finance.imf_datamapper_metadata.list` · `GET /external/datamapper/api/v1/indicators` · passed 3/3 live tests, ~1313 ms

Example:

```json
{
  "action": "finance.imf_datamapper_metadata.list",
  "inputs": {}
}
```

### List of countries and their codes

`finance.imf_datamapper_metadata2.list` · `GET /external/datamapper/api/v1/countries` · passed 3/3 live tests, ~270 ms

Example:

```json
{
  "action": "finance.imf_datamapper_metadata2.list",
  "inputs": {}
}
```

### Yearly values and forecasts of an indicator for all countries

`finance.imf_datamapper_indicators.get` · `GET /external/datamapper/api/v1/{indicator}` · passed 3/3 live tests, ~442 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `indicator` | yes | string | `"NGDP_RPCH"` |

Example:

```json
{
  "action": "finance.imf_datamapper_indicators.get",
  "inputs": {
    "indicator": "NGDP_RPCH"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.imf.org.

