# gis2.sandyspringsga.gov

Public records and map data published by gis2.sandyspringsga.gov in the United States: Address Points Sandy Springs, City Maintained Properties in Sandy Springs, Sidewalk Assets.

- **Category:** government
- **Website:** https://gis2.sandyspringsga.gov/arcgis/rest/services
- **API:** https://gis2.sandyspringsga.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis2.sandyspringsga.gov

`government.usgis_gis2_sandyspri_services.list` · `GET /services` · passed 3/3 live tests, ~652 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis2_sandyspri_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Address Points Sandy Springs (gis2.sandyspringsga.gov)

`government.usgis_gis2_sandyspri_top1.get` · `GET /services/OpenData/General_Reference/MapServer/100/query` · passed 3/3 live tests, ~651 ms

Address points for the City of Sandy Springs, including parcel, subaddress, and utility locations used for mapping and data collection.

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
  "action": "government.usgis_gis2_sandyspri_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Maintained Properties in Sandy Springs (gis2.sandyspringsga.gov)

`government.usgis_gis2_sandyspri_top2.get` · `GET /services/Basemap/City_Maintained_Properties/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Locations of properties owned or maintained by the City of Sandy Springs, with address, ownership, and property reference details.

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
  "action": "government.usgis_gis2_sandyspri_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sidewalk Assets (gis2.sandyspringsga.gov)

`government.usgis_gis2_sandyspri_top3.get` · `GET /services/OpenData/General_Reference/FeatureServer/0/query` · passed 3/3 live tests, ~447 ms

Sidewalk locations drawn as linear physical assets in Sandy Springs, Georgia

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
  "action": "government.usgis_gis2_sandyspri_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis2.sandyspringsga.gov.

