# Energi Data Service (Denmark)

Danish and Nordic power system data from Energinet: day-ahead prices, CO2 intensity, production and consumption, with a description of every dataset.

- **Category:** data
- **Website:** https://www.energidataservice.dk/guides/api-guides
- **API:** https://api.energidataservice.dk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the columns and description of a dataset

`data.energi_data_service_energy.get` · `GET /meta/dataset/{dataset}` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset` | yes | string | `"DayAheadPrices"` |

Example:

```json
{
  "action": "data.energi_data_service_energy.get",
  "inputs": {
    "dataset": "DayAheadPrices"
  }
}
```

### Get the latest rows of an energy dataset

`data.energi_data_service_energy2.get` · `GET /dataset/{dataset}` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset` | yes | string | `"DayAheadPrices"` |
| `limit` | yes | integer | `5` |
| `filter` | no | string |  |

Example:

```json
{
  "action": "data.energi_data_service_energy2.get",
  "inputs": {
    "dataset": "DayAheadPrices",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.energidataservice.dk.

