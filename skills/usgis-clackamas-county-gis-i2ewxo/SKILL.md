# Clackamas County GIS

Public records and map data published by Clackamas County GIS in the United States: RV Shelter Locations View, Clackamas County Evacuation Zones View, City Boundaries.

- **Category:** government
- **Website:** https://services3.arcgis.com/I2eWXOndpF9m8oKC/arcgis/rest/services
- **API:** https://services3.arcgis.com/I2eWXOndpF9m8oKC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Clackamas County GIS

`government.usgis_clackamas_coun_services.list` · `GET /services` · passed 3/3 live tests, ~203 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_clackamas_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Clackamas County Evacuation Zones View (Clackamas County GIS)

`government.usgis_clackamas_coun_top2.get` · `GET /services/Clackamas_County_Evacuation_Zones_View_New/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

Active evacuation zones in Clackamas County.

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
  "action": "government.usgis_clackamas_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Boundaries (Clackamas County GIS)

`government.usgis_clackamas_coun_top3.get` · `GET /services/City_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

Clackamas County city limit boundaries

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
  "action": "government.usgis_clackamas_coun_top3.get",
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

- `/services/RV_Shelter_Locations_View/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

