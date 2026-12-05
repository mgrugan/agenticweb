# gis.achdidaho.org

Public records and map data published by gis.achdidaho.org in the United States: Official ROW, FYP Road Projects, Sidewalks.

- **Category:** government
- **Website:** https://gis.achdidaho.org/server/rest/services
- **API:** https://gis.achdidaho.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.achdidaho.org

`government.usgis_gis_achdidaho_services.list` · `GET /services` · passed 3/3 live tests, ~464 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_achdidaho_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Official ROW (gis.achdidaho.org)

`government.usgis_gis_achdidaho_top1.get` · `GET /services/ArcGIS_Hub/Official_ROW/FeatureServer/1/query` · passed 3/3 live tests, ~103 ms

is dataset represents the official right of way (ROW) boundaries within the Ada County Highway District (ACHD) jurisdiction in Ada County, Idaho. Features are represented as polygon geometries corresponding to legally established right of way corridors along the ACHD roadway network as recorded and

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
  "action": "government.usgis_gis_achdidaho_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FYP Road Projects (gis.achdidaho.org)

`government.usgis_gis_achdidaho_top2.get` · `GET /services/ArcGIS_Hub/FYP_Road_Projects/FeatureServer/1/query` · passed 3/3 live tests, ~703 ms

This dataset represents planned capital projects that have dedicated funding in the Ada County Highway District (ACHD) Five Year Work Plan in Ada County, Idaho. Features are represented as line geometries corresponding to project locations programmed for construction or improvement within the curren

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
  "action": "government.usgis_gis_achdidaho_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sidewalks (gis.achdidaho.org)

`government.usgis_gis_achdidaho_top3.get` · `GET /services/ArcGIS_Hub/Sidewalks/FeatureServer/1/query` · passed 3/3 live tests, ~133 ms

This dataset represents the sidewalk network within the Ada County Highway District (ACHD) jurisdiction in Ada County, Idaho. Features are represented as line geometries corresponding to individual sidewalk segments along the ACHD road network.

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
  "action": "government.usgis_gis_achdidaho_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.achdidaho.org.

