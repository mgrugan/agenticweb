# World Bank WITS Trade Statistics

A country's total exports, imports and average tariffs by year from the World Integrated Trade Solution, for trade-flow sizing and country briefings.

- **Category:** data
- **Website:** https://wits.worldbank.org/witsapiintro.aspx
- **API:** https://wits.worldbank.org
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a country's exports to the world by product group for a year

`data.wits_world_bank_trad_trade.get` · `GET /API/V1/SDMX/V21/datasource/tradestats-trade/reporter/{reporter}/year/{year}/partner/wld/product/all/indicator/XPRT-TRD-VL` · passed 3/3 live tests, ~4357 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `reporter` | yes | string | `"usa"` |
| `year` | yes | integer | `2021` |
| `format` | yes | string | `"JSON"` |

Example:

```json
{
  "action": "data.wits_world_bank_trad_trade.get",
  "inputs": {
    "reporter": "usa",
    "year": 2021,
    "format": "JSON"
  }
}
```

### Get a country's imports from the world by product group for a year

`data.wits_world_bank_trad_trade2.get` · `GET /API/V1/SDMX/V21/datasource/tradestats-trade/reporter/{reporter}/year/{year}/partner/wld/product/all/indicator/MPRT-TRD-VL` · passed 3/3 live tests, ~2795 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `reporter` | yes | string | `"usa"` |
| `year` | yes | integer | `2021` |
| `format` | yes | string | `"JSON"` |

Example:

```json
{
  "action": "data.wits_world_bank_trad_trade2.get",
  "inputs": {
    "reporter": "usa",
    "year": 2021,
    "format": "JSON"
  }
}
```

### Get the average tariff a country applies by product group

`data.wits_world_bank_trad_trade3.get` · `GET /API/V1/SDMX/V21/datasource/tradestats-tariff/reporter/{reporter}/year/{year}/partner/wld/product/all/indicator/AHS-SMPL-AVRG` · passed 3/3 live tests, ~3634 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `reporter` | yes | string | `"usa"` |
| `year` | yes | integer | `2021` |
| `format` | yes | string | `"JSON"` |

Example:

```json
{
  "action": "data.wits_world_bank_trad_trade3.get",
  "inputs": {
    "reporter": "usa",
    "year": 2021,
    "format": "JSON"
  }
}
```

## Site map

Crawled 3 page(s) on https://wits.worldbank.org.

