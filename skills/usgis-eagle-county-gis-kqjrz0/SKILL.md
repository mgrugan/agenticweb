# Eagle County GIS

Public records and map data published by Eagle County GIS in the United States: cleaned positionsCSV, SpecialEvent Basemap, Stormwater Infrastructure view.

- **Category:** government
- **Website:** https://services3.arcgis.com/kQJrz0VPtbNiqAV4/arcgis/rest/services
- **API:** https://services3.arcgis.com/kQJrz0VPtbNiqAV4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Eagle County GIS

`government.usgis_eagle_county_g_services.list` · `GET /services` · passed 3/3 live tests, ~211 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_eagle_county_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SpecialEvent Basemap (Eagle County GIS)

`government.usgis_eagle_county_g_top2.get` · `GET /services/SpecialEvent_Basemap/FeatureServer/2/query` · passed 3/3 live tests, ~98 ms

SpecialEvent Basemap, published by Eagle County GIS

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
  "action": "government.usgis_eagle_county_g_top2.get",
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

- `/services/cleaned_positions/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Stormwater_Infrastructure_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

