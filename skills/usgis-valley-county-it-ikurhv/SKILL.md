# Valley County IT

Public records and map data published by Valley County IT in the United States: RoadsLabels, Address Points, IdahoCities.

- **Category:** government
- **Website:** https://services6.arcgis.com/ikurHvtarxfN6u3u/arcgis/rest/services
- **API:** https://services6.arcgis.com/ikurHvtarxfN6u3u/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Valley County IT

`government.usgis_valley_county_services.list` · `GET /services` · passed 3/3 live tests, ~191 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_valley_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RoadsLabels (Valley County IT)

`government.usgis_valley_county_top1.get` · `GET /services/RoadsLabels/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

This map services contains an unsplit Valley County roads spatial data layer to decrease the amount of labels that show up in the online maps and applications. A second layer for major roads only has been added for small scale geographic extents.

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
  "action": "government.usgis_valley_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address Points (Valley County IT)

`government.usgis_valley_county_top2.get` · `GET /services/Address_NonCollector/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Hosted Feature Service of Valley County Address Points. These data are updated continuously as addressing is created or modified. The Planning and Zoning department created addressing for Valley County while each municipality (Cascade, Donnelly, McCall) is responsible for addressing within their imp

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
  "action": "government.usgis_valley_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IdahoCities (Valley County IT)

`government.usgis_valley_county_top3.get` · `GET /services/IdahoCities/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Cities in and surrounding Valley County, Idaho. Any hosted feature services available in AGOL or Living Atlas only have major cities, so this was downloaded from an Idaho-specific dataset, and then filtered by Valley County and the area just surrounding Valley County for use in all the online maps a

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
  "action": "government.usgis_valley_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Valley County IT

`government.usgis_valley_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RoadsLabels"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_valley_county_rows.get",
  "inputs": {
    "service": "RoadsLabels",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

