# Data Source: Wikipedia - Developed by GIS Services

Public records and map data published by Data Source: Wikipedia - Developed by GIS Services in the United States: Placenames Main Sheet, Significant Earthquake Events (1610 BC - 2016 AD), Fall Chinook Habitat Distribution.

- **Category:** government
- **Website:** https://services3.arcgis.com/NTJsLVWbwmJUuz1z/arcgis/rest/services
- **API:** https://services3.arcgis.com/NTJsLVWbwmJUuz1z/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Data Source: Wikipedia - Developed by…

`government.usgis_data_source_wi_services.list` · `GET /services` · passed 3/3 live tests, ~120 ms

List the map data services published by Data Source: Wikipedia - Developed by GIS Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_data_source_wi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fall Chinook Habitat Distribution (Data Source: Wikipedia - Developed by GIS …

`government.usgis_data_source_wi_top3.get` · `GET /services/Fall_Chinook_Habitat_Distribution/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

The Oregon Fish Habitat Distribution Database contains dozens of datasets that represent species specific, and in some cases genus specific, fish habitats within the waters of the state. The purpose of this database is to provide an inventory of fish habitat distribution in support of various natura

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
  "action": "government.usgis_data_source_wi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Placenames___Main_Sheet_/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Significant_Earthquake_Events_1750bc_to_2016ad/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

