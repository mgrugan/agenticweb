# maps.co.palm-beach.fl.us

Public records and map data published by maps.co.palm-beach.fl.us in the United States: Road Centerlines, COVID Business Complaints.

- **Category:** government
- **Website:** https://maps.co.palm-beach.fl.us/arcgis/rest/services
- **API:** https://maps.co.palm-beach.fl.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.co.palm-beach.fl.us

`government.usgis_maps_palm_beac_services.list` · `GET /services` · passed 3/3 live tests, ~61 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_palm_beac_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Road Centerlines (maps.co.palm-beach.fl.us)

`government.usgis_maps_palm_beac_top1.get` · `GET /services/OpenData/Transportation_Open_Data/MapServer/0/query` · passed 3/3 live tests, ~71 ms

Parcel Right-of-Way Centerline Road base file.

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
  "action": "government.usgis_maps_palm_beac_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### COVID Business Complaints (maps.co.palm-beach.fl.us)

`government.usgis_maps_palm_beac_top2.get` · `GET /services/COVID19/COVID_Business_Violations/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Palm Beach County feature layer of public complaints of businesses that are not complying to County COVID-19 guidelines. Map is to be summarized in a public-facing dashboard.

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
  "action": "government.usgis_maps_palm_beac_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.co.palm-beach.fl.us.

