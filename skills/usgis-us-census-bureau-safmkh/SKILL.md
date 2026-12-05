# US Census Bureau

Public records and map data published by US Census Bureau in the United States: Parcels (Public), Census Blocks.

- **Category:** government
- **Website:** https://services2.arcgis.com/safmkHh6IfIYbpgO/arcgis/rest/services
- **API:** https://services2.arcgis.com/safmkHh6IfIYbpgO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Census Bureau

`government.usgis_us_census_bure_services.list` · `GET /services` · passed 3/3 live tests, ~286 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_us_census_bure_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Census Blocks (US Census Bureau)

`government.usgis_us_census_bure_top2.get` · `GET /services/BigBearLake_CensusBlocks/FeatureServer/0/query` · passed 3/3 live tests, ~266 ms

The feature layer provides detailed geographic and demographic data for the census blocks within Big Bear Lake. This dataset is essential for urban planning, demographic analysis, and understanding population distribution within the city.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_us_census_bure_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Big_Bear_Lake_Parcels/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

