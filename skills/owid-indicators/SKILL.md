# Our World in Data Indicators

Get the data and the source, unit and description of an Our World in Data indicator by its numeric ID.

- **Category:** data
- **Website:** https://docs.owid.io/projects/etl/api/
- **API:** https://api.ourworldindata.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the description, unit and source of an indicator

`data.owid_indicators_indicators.get` · `GET /v1/indicators/{id}.metadata.json` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `900801` |

Example:

```json
{
  "action": "data.owid_indicators_indicators.get",
  "inputs": {
    "id": 900801
  }
}
```

### Get the values of an indicator

`data.owid_indicators_indicators2.get` · `GET /v1/indicators/{id}.data.json` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `900801` |

Example:

```json
{
  "action": "data.owid_indicators_indicators2.get",
  "inputs": {
    "id": 900801
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.owid.io.
Forms found: 3 (0 search).

