# Hunt County Appraisal District

Public records and map data published by Hunt County Appraisal District in the United States: Hunt CAD Parcel Data, HuntCADWebService.

- **Category:** government
- **Website:** https://services3.arcgis.com/GIIiqmeq0npieHV9/arcgis/rest/services
- **API:** https://services3.arcgis.com/GIIiqmeq0npieHV9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Hunt County Appraisal District

`government.usgis_hunt_county_ap_services.list` · `GET /services` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_hunt_county_ap_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HuntCADWebService (Hunt County Appraisal District)

`government.usgis_hunt_county_ap_top2.get` · `GET /services/HuntCADWebService/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

Hunt Cad web service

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
  "action": "government.usgis_hunt_county_ap_top2.get",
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

- `/services/Hunt_CAD_Parcel_Data/FeatureServer/4/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

