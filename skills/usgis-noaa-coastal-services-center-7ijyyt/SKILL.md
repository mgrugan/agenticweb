# NOAA Coastal Services Center

Public records and map data published by NOAA Coastal Services Center in the United States: Elm Zigzag Sawfly Detections Public, Bedrock Lithology, New England Electrical Transmission Substations.

- **Category:** government
- **Website:** https://services1.arcgis.com/7iJyYTjCtKsZS1LR/arcgis/rest/services
- **API:** https://services1.arcgis.com/7iJyYTjCtKsZS1LR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NOAA Coastal Services Center

`government.usgis_noaa_coastal_s_services.list` · `GET /services` · passed 3/3 live tests, ~897 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_noaa_coastal_s_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### New England Electrical Transmission Substations (NOAA Coastal Services Center)

`government.usgis_noaa_coastal_s_top3.get` · `GET /services/New_England_Electrical_Transmission_Substations/FeatureServer/2/query` · passed 3/3 live tests, ~44 ms

To support coastal and ocean planning and other activities pursuant to the Energy Policy Act, Coastal Zone Management Act, Magnuson-Stevens Fishery...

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
  "action": "government.usgis_noaa_coastal_s_top3.get",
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

- `/services/EZS_Town_Detections_Editable_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/bedlith/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

