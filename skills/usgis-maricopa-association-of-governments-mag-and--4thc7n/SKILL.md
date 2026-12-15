# Maricopa Association of Governments (MAG) and the MAG member agencies.

Public records and map data published by Maricopa Association of Governments (MAG) and the MAG member agencies. in the United States: Arizona Grid Halfsqmi 1miDemos, Schools Private Parochial AZ, HousingDevelopments ExportFeatures.

- **Category:** government
- **Website:** https://services5.arcgis.com/4Thc7N8raWVgV38C/arcgis/rest/services
- **API:** https://services5.arcgis.com/4Thc7N8raWVgV38C/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Maricopa Association of Governments (…

`government.usgis_maricopa_assoc_services.list` · `GET /services` · passed 3/3 live tests, ~1144 ms

List the map data services published by Maricopa Association of Governments (MAG) and the MAG member agencies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maricopa_assoc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Arizona Grid Halfsqmi 1miDemos (Maricopa Association of Governments (MAG) and…

`government.usgis_maricopa_assoc_top1.get` · `GET /services/Arizona_Grid_Halfsqmi_1miDemos/FeatureServer/2/query` · passed 3/3 live tests, ~123 ms

Arizona Grid Halfsqmi 1miDemos, published by Maricopa Association of Governments (MAG) and the MAG member agencies.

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
  "action": "government.usgis_maricopa_assoc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Schools Private Parochial AZ (Maricopa Association of Governments (MAG) and t…

`government.usgis_maricopa_assoc_top2.get` · `GET /services/Schools_Private_Parochial_AZ/FeatureServer/245/query` · passed 3/3 live tests, ~111 ms

The intention with which the data set was developed is for general reference only. It is representative only presenting a single point in time for the topic "learning sites." It is not the final or authoritative legal documentation for the learning sites data or locations. All locations were verifi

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
  "action": "government.usgis_maricopa_assoc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HousingDevelopments ExportFeatures (Maricopa Association of Governments (MAG)…

`government.usgis_maricopa_assoc_top3.get` · `GET /services/HousingDevelopments_ExportFeatures/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

These data represent known development projects in Maricopa and Pinal Counties, Arizona.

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
  "action": "government.usgis_maricopa_assoc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Maricopa Association of Governments…

`government.usgis_maricopa_assoc_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~16 ms

Get rows from any data layer published by Maricopa Association of Governments (MAG) and the MAG member agencies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Arizona_Grid_Halfsqmi_1miDemos"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_maricopa_assoc_rows.get",
  "inputs": {
    "service": "Arizona_Grid_Halfsqmi_1miDemos",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

