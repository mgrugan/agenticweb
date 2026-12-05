# Nevada County GIS

Public records and map data published by Nevada County GIS in the United States: Parcel Situs Address, Fire Districts, Parcel Information.

- **Category:** government
- **Website:** https://maps.nevadacountyca.gov/arcgis/rest/services
- **API:** https://maps.nevadacountyca.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nevada County GIS

`government.usgis_maps_nevadacou_services.list` · `GET /services` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_nevadacou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Situs Address (Nevada County GIS)

`government.usgis_maps_nevadacou_top1.get` · `GET /services/web_public/Open_Data_Layers_Nevada_County/FeatureServer/100/query` · passed 3/3 live tests, ~131 ms

Tax parcels with physical address, also known as situs address.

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
  "action": "government.usgis_maps_nevadacou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fire Districts (Nevada County GIS)

`government.usgis_maps_nevadacou_top2.get` · `GET /services/web_public/Open_Data_Layers_Nevada_County_2/FeatureServer/300/query` · passed 3/3 live tests, ~127 ms

Fire Districts for Nevada County.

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
  "action": "government.usgis_maps_nevadacou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcel Information (Nevada County GIS)

`government.usgis_maps_nevadacou_top3.get` · `GET /services/web_public/Open_Data_Layers_Nevada_County_1/FeatureServer/200/query` · passed 3/3 live tests, ~127 ms

Tax parcels with Assessor, District, and details information.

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
  "action": "government.usgis_maps_nevadacou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.nevadacountyca.gov.

