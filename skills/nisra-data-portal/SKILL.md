# NISRA Data Portal (Northern Ireland)

Read Northern Ireland official statistics tables, such as mid-year population estimates, as JSON-stat data or just their structure.

- **Category:** government
- **Website:** https://data.nisra.gov.uk/
- **API:** https://ws-data.nisra.gov.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the data of a statistics table

`government.nisra_data_portal_statistics.get` · `GET /public/api.restful/PxStat.Data.Cube_API.ReadDataset/{matrix}/JSON-stat/2.0/en` · passed 3/3 live tests, ~462 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `matrix` | yes | string | `"MYE01T01"` |

Example:

```json
{
  "action": "government.nisra_data_portal_statistics.get",
  "inputs": {
    "matrix": "MYE01T01"
  }
}
```

### Get the dimensions of a statistics table without the data

`government.nisra_data_portal_statistics2.get` · `GET /public/api.restful/PxStat.Data.Cube_API.ReadMetadata/{matrix}/JSON-stat/2.0/en` · passed 3/3 live tests, ~296 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `matrix` | yes | string | `"MYE01T01"` |

Example:

```json
{
  "action": "government.nisra_data_portal_statistics2.get",
  "inputs": {
    "matrix": "MYE01T01"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.nisra.gov.uk.

