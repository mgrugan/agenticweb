# Planning Data for England

Look up official English geography and planning records (local authorities, conservation areas, parishes and more) by dataset or by a map point.

- **Category:** government
- **Website:** https://www.planning.data.gov.uk/docs
- **API:** https://www.planning.data.gov.uk
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one record by its entity number

`government.planning_data_englan_entities.get` · `GET /entity/{entity}.json` · passed 3/3 live tests, ~186 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `entity` | yes | integer | `1` |

Example:

```json
{
  "action": "government.planning_data_englan_entities.get",
  "inputs": {
    "entity": 1
  }
}
```

### List the records in a dataset

`government.planning_data_englan_entities2.get` · `GET /entity.json` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset` | yes | string | `"local-authority"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "government.planning_data_englan_entities2.get",
  "inputs": {
    "dataset": "local-authority",
    "limit": 3
  }
}
```

### Find the records of a dataset that cover a map point

`government.planning_data_englan_entities3.get` · `GET /entity.json` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset` | yes | string | `"local-authority-district"` |
| `longitude` | yes | number | `-0.1276` |
| `latitude` | yes | number | `51.5072` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "government.planning_data_englan_entities3.get",
  "inputs": {
    "dataset": "local-authority-district",
    "longitude": -0.1276,
    "latitude": 51.5072,
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://www.planning.data.gov.uk.
Forms found: 1 (0 search).

