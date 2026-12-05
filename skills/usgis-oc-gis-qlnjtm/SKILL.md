# OC GIS

Public records and map data published by OC GIS in the United States: CivQuest, DCR Conservation Easements(M), Airport Clearance Layer.

- **Category:** government
- **Website:** https://services8.arcgis.com/QlNjtMU89yOFWrJ8/arcgis/rest/services
- **API:** https://services8.arcgis.com/QlNjtMU89yOFWrJ8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by OC GIS

`government.usgis_oc_gis_qlnjtm_services.list` · `GET /services` · passed 3/3 live tests, ~214 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oc_gis_qlnjtm_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DCR Conservation Easements(M) (OC GIS)

`government.usgis_oc_gis_qlnjtm_top2.get` · `GET /services/DCR_Conservation_Easements/FeatureServer/0/query` · passed 3/3 live tests, ~54 ms

Statewide GIS coverage of Conservation Lands in Virginia to serve as a land conservation planning tool. Clipped to Orange County, VA.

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
  "action": "government.usgis_oc_gis_qlnjtm_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Airport Clearance Layer (OC GIS)

`government.usgis_oc_gis_qlnjtm_top3.get` · `GET /services/Airport_Clearance_Layer_Fin/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

This layer displays the airport clearance zoning for Orange and Gordonsville airport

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
  "action": "government.usgis_oc_gis_qlnjtm_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/CivQuest/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

