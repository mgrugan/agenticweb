# Deutsche Bundesbank Statistics

Official time series from Germany's central bank: euro exchange rates, German government bond yields and other financial statistics.

- **Category:** finance
- **Website:** https://api.statistiken.bundesbank.de/doc/index.html
- **API:** https://api.statistiken.bundesbank.de
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Daily yield on 10-year German government bonds

`finance.bundesbank_statistic_yields.get` · `GET /rest/data/BBSIS/D.I.ZAR.ZI.EUR.S1311.B.A604.R10XX.R.A.A._Z._Z.A` · passed 3/3 live tests, ~1071 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"sdmx_json"` |
| `lastNObservations` | no | integer |  |

Example:

```json
{
  "action": "finance.bundesbank_statistic_yields.get",
  "inputs": {
    "format": "sdmx_json"
  }
}
```

### Daily euro reference rate against a currency

`finance.bundesbank_statistic_fx.get` · `GET /rest/data/BBEX3/D.{currency}.EUR.BB.AC.000` · passed 3/3 live tests, ~1100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `currency` | yes | string | `"USD"` |
| `format` | yes | string | `"sdmx_json"` |
| `lastNObservations` | no | integer |  |

Example:

```json
{
  "action": "finance.bundesbank_statistic_fx.get",
  "inputs": {
    "currency": "USD",
    "format": "sdmx_json"
  }
}
```

### Most recent values of any Bundesbank time series

`finance.bundesbank_statistic_series.get` · `GET /rest/data/{flow}/{key}` · passed 3/3 live tests, ~1106 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `flow` | yes | string | `"BBEX3"` |
| `key` | yes | string | `"D.GBP.EUR.BB.AC.000"` |
| `format` | yes | string | `"sdmx_json"` |
| `lastNObservations` | no | integer |  |

Example:

```json
{
  "action": "finance.bundesbank_statistic_series.get",
  "inputs": {
    "flow": "BBEX3",
    "key": "D.GBP.EUR.BB.AC.000",
    "format": "sdmx_json"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.statistiken.bundesbank.de.

