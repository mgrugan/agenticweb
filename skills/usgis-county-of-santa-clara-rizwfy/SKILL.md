# County of Santa Clara

Public records and map data published by County of Santa Clara in the United States: County Boundary, Climate Change Indicators by Census Tract, Climate Change Indicators by Zip Code.

- **Category:** government
- **Website:** https://services2.arcgis.com/RiZWfy7B1r76pKTz/arcgis/rest/services
- **API:** https://services2.arcgis.com/RiZWfy7B1r76pKTz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of Santa Clara

`government.usgis_county_of_sant_services.list` · `GET /services` · passed 3/3 live tests, ~617 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_sant_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Climate Change Indicators by Census Tract (County of Santa Clara)

`government.usgis_county_of_sant_top2.get` · `GET /services/Climate_Change_Indicators_by_Census_Tract/FeatureServer/0/query` · passed 3/3 live tests, ~161 ms

Census tracts with attribute information representing climate change indicators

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
  "action": "government.usgis_county_of_sant_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Climate Change Indicators by Zip Code (County of Santa Clara)

`government.usgis_county_of_sant_top3.get` · `GET /services/Climate_Change_Indicators_by_Zip_Code/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

Zip codes with attribute information representing climate change indicators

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
  "action": "government.usgis_county_of_sant_top3.get",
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

- `/services/County_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

