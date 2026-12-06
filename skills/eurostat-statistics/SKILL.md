# Eurostat Statistics

Official European Union statistics from Eurostat: inflation, unemployment, GDP growth and long-term government bond yields for the euro area and each member country.

- **Category:** finance
- **Website:** https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-getting-started/api
- **API:** https://ec.europa.eu
- **robots.txt:** 203 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Monthly 10-year government bond yield (Maastricht criterion)

`finance.eurostat_statistics_yields.get` · `GET /eurostat/api/dissemination/statistics/1.0/data/irt_lt_mcby_m` · passed 3/3 live tests, ~184 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"JSON"` |
| `geo` | yes | string | `"DE"` |
| `lastTimePeriod` | no | integer |  |

Example:

```json
{
  "action": "finance.eurostat_statistics_yields.get",
  "inputs": {
    "format": "JSON",
    "geo": "DE"
  }
}
```

### Annual inflation rate (HICP) by month

`finance.eurostat_statistics_inflation.get` · `GET /eurostat/api/dissemination/statistics/1.0/data/prc_hicp_manr` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"JSON"` |
| `geo` | yes | string | `"EA"` |
| `coicop` | yes | string | `"CP00"` |
| `lastTimePeriod` | no | integer |  |

Example:

```json
{
  "action": "finance.eurostat_statistics_inflation.get",
  "inputs": {
    "format": "JSON",
    "geo": "EA",
    "coicop": "CP00"
  }
}
```

### Quarterly real GDP growth

`finance.eurostat_statistics_gdp.get` · `GET /eurostat/api/dissemination/statistics/1.0/data/namq_10_gdp` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"JSON"` |
| `geo` | yes | string | `"EA20"` |
| `unit` | yes | string | `"CLV_PCH_PRE"` |
| `s_adj` | yes | string | `"SCA"` |
| `na_item` | yes | string | `"B1GQ"` |
| `lastTimePeriod` | no | integer |  |

Example:

```json
{
  "action": "finance.eurostat_statistics_gdp.get",
  "inputs": {
    "format": "JSON",
    "geo": "EA20",
    "unit": "CLV_PCH_PRE",
    "s_adj": "SCA",
    "na_item": "B1GQ"
  }
}
```

### Monthly unemployment rate

`finance.eurostat_statistics_labour.get` · `GET /eurostat/api/dissemination/statistics/1.0/data/une_rt_m` · passed 3/3 live tests, ~204 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"JSON"` |
| `geo` | yes | string | `"EA20"` |
| `s_adj` | yes | string | `"SA"` |
| `age` | yes | string | `"TOTAL"` |
| `sex` | yes | string | `"T"` |
| `unit` | yes | string | `"PC_ACT"` |
| `lastTimePeriod` | no | integer |  |

Example:

```json
{
  "action": "finance.eurostat_statistics_labour.get",
  "inputs": {
    "format": "JSON",
    "geo": "EA20",
    "s_adj": "SA",
    "age": "TOTAL",
    "sex": "T",
    "unit": "PC_ACT"
  }
}
```

## Site map

Crawled 3 page(s) on https://ec.europa.eu.
Forms found: 4 (0 search).

