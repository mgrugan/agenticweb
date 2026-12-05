# Washington Department of Fish and Wildlife

Public records and map data published by Washington Department of Fish and Wildlife in the United States: Wildlife Areas, High Resolution Change Detection.

- **Category:** government
- **Website:** https://geodataservices.wdfw.wa.gov/arcgis/rest/services
- **API:** https://geodataservices.wdfw.wa.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington Department of Fish and Wil…

`government.usgis_geodataservice_services.list` · `GET /services` · passed 3/3 live tests, ~72 ms

List the map data services published by Washington Department of Fish and Wildlife

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geodataservice_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wildlife Areas (Washington Department of Fish and Wildlife)

`government.usgis_geodataservice_top1.get` · `GET /services/MapServices/WildlifeAreas/MapServer/0/query` · passed 3/3 live tests, ~77 ms

The purpose of this feature class is to provide an attribute based approach for identifying lands where 1) hunting opportunities are promoted and 2) where a Washington Discover Pass is required. A secondary purpose is to support ArcGIS map series functionality by providing unique occurences of Wildi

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
  "action": "government.usgis_geodataservice_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### High Resolution Change Detection (Washington Department of Fish and Wildlife)

`government.usgis_geodataservice_top2.get` · `GET /services/MapServices/WDFWGeospatialOpenDataCollection/MapServer/0/query` · passed 3/3 live tests, ~656 ms

The data is intended to help monitor and assess trends in land cover change over time. The polygons represent areas which have experienced change. These changes primarily include significant loss of tree cover or areas that have been converted to "permanent" human use (i.e. roads, buildings). Data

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
  "action": "government.usgis_geodataservice_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geodataservices.wdfw.wa.gov.

