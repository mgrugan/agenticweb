# Vilas County Land Information Department

Public records and map data published by Vilas County Land Information Department in the United States: Culvert Locations, Vilas County Broadband Speed.

- **Category:** government
- **Website:** https://services1.arcgis.com/EpBsZtekrgiFz19U/arcgis/rest/services
- **API:** https://services1.arcgis.com/EpBsZtekrgiFz19U/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Vilas County Land Information Department

`government.usgis_vilas_county_l_services.list` · `GET /services` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_vilas_county_l_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Vilas County Broadband Speed (Vilas County Land Information Department)

`government.usgis_vilas_county_l_top2.get` · `GET /services/Vilas_County_Broadband_Speed/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

This map shows broadband upload speed and download speed throughout Vilas County, Wisconsin.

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
  "action": "government.usgis_vilas_county_l_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Culvert_Points/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

