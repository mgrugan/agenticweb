# UK Office for National Statistics Time Series

UK official time series as JSON: CPI, CPIH, RPI, average weekly earnings, GDP. Full yearly, quarterly and monthly history for indexation and uplift calculations.

- **Category:** government
- **Website:** https://www.ons.gov.uk/timeseriestool
- **API:** https://www.ons.gov.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### UK inflation and price index series

`government.ons_time_series_inflation.get` · `GET /economy/inflationandpriceindices/timeseries/{cdid}/{dataset}/data` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cdid` | yes | string | `"d7bt"` |
| `dataset` | yes | string | `"mm23"` |

Example:

```json
{
  "action": "government.ons_time_series_inflation.get",
  "inputs": {
    "cdid": "d7bt",
    "dataset": "mm23"
  }
}
```

### UK earnings series

`government.ons_time_series_earnings.get` · `GET /employmentandlabourmarket/peopleinwork/earningsandworkinghours/timeseries/{cdid}/{dataset}/data` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cdid` | yes | string | `"kab9"` |
| `dataset` | yes | string | `"emp"` |

Example:

```json
{
  "action": "government.ons_time_series_earnings.get",
  "inputs": {
    "cdid": "kab9",
    "dataset": "emp"
  }
}
```

### UK GDP series

`government.ons_time_series_gdp.get` · `GET /economy/grossdomesticproductgdp/timeseries/{cdid}/{dataset}/data` · passed 3/3 live tests, ~46 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cdid` | yes | string | `"ihyq"` |
| `dataset` | yes | string | `"qna"` |

Example:

```json
{
  "action": "government.ons_time_series_gdp.get",
  "inputs": {
    "cdid": "ihyq",
    "dataset": "qna"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.ons.gov.uk.
Forms found: 12 (4 search).

