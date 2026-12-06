# Swiss National Bank Data

Official Swiss National Bank statistics: the SNB policy rate and SARON, Swiss franc exchange rates, and Swiss government bond yields.

- **Category:** finance
- **Website:** https://data.snb.ch/en/help_api
- **API:** https://data.snb.ch
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### What a data table contains (its series and labels)

`finance.snb_data_portal_metadata.get` · `GET /api/cube/{cube}/dimensions/en` · passed 3/3 live tests, ~493 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cube` | yes | string | `"devkum"` |

Example:

```json
{
  "action": "finance.snb_data_portal_metadata.get",
  "inputs": {
    "cube": "devkum"
  }
}
```

### SNB policy rate, SARON and other official interest rates by month

`finance.snb_data_portal_rates.get` · `GET /api/cube/snboffzisa/data/json/en` · passed 3/3 live tests, ~270 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fromDate` | yes | string | `"2024-01"` |
| `toDate` | yes | string | `"2024-06"` |

Example:

```json
{
  "action": "finance.snb_data_portal_rates.get",
  "inputs": {
    "fromDate": "2024-01",
    "toDate": "2024-06"
  }
}
```

### Monthly Swiss franc exchange rates against major currencies

`finance.snb_data_portal_fx.get` · `GET /api/cube/devkum/data/json/en` · passed 3/3 live tests, ~468 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fromDate` | yes | string | `"2024-01"` |
| `toDate` | yes | string | `"2024-03"` |

Example:

```json
{
  "action": "finance.snb_data_portal_fx.get",
  "inputs": {
    "fromDate": "2024-01",
    "toDate": "2024-03"
  }
}
```

### Swiss Confederation bond yields by maturity

`finance.snb_data_portal_yields.get` · `GET /api/cube/rendoblim/data/json/en` · passed 3/3 live tests, ~235 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fromDate` | yes | string | `"2024-01"` |
| `toDate` | yes | string | `"2024-03"` |

Example:

```json
{
  "action": "finance.snb_data_portal_yields.get",
  "inputs": {
    "fromDate": "2024-01",
    "toDate": "2024-03"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.snb.ch.

