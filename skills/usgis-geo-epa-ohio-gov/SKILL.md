# geo.epa.ohio.gov

Public records and map data published by geo.epa.ohio.gov in the United States: State (surrounding Ohio states greyed out), NPDES Individual Permits, MS4 Regulated Areas 2020 - 2030 (Current).

- **Category:** government
- **Website:** https://geo.epa.ohio.gov/arcgis/rest/services
- **API:** https://geo.epa.ohio.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by geo.epa.ohio.gov

`government.usgis_geo_epa_ohio_services.list` · `GET /services` · passed 3/3 live tests, ~381 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geo_epa_ohio_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### State (surrounding Ohio states greyed out) (geo.epa.ohio.gov)

`government.usgis_geo_epa_ohio_top1.get` · `GET /services/geopol/Boundaries_WM/MapServer/8/query` · passed 3/3 live tests, ~45 ms

Ohio state boundary with surrounding states grayed out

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
  "action": "government.usgis_geo_epa_ohio_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NPDES Individual Permits (geo.epa.ohio.gov)

`government.usgis_geo_epa_ohio_top2.get` · `GET /services/SurfaceWater/NPDES/MapServer/0/query` · passed 3/3 live tests, ~506 ms

National Pollutant Discharge Elimination System (NPDES) individual permits in Ohio.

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
  "action": "government.usgis_geo_epa_ohio_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MS4 Regulated Areas 2020 - 2030 (Current) (geo.epa.ohio.gov)

`government.usgis_geo_epa_ohio_top3.get` · `GET /services/SurfaceWater/MS4_RegulatedAreas/MapServer/0/query` · passed 3/3 live tests, ~709 ms

Ohio regulated MS4 areas includes urban areas defined under the 2000, 2010, and 2020 Census as well as more than 30 cities located outside of the the urban areas that are also covered by a storm water permit.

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
  "action": "government.usgis_geo_epa_ohio_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geo.epa.ohio.gov.

