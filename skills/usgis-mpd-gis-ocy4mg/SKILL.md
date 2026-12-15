# MPD GIS

Public records and map data published by MPD GIS in the United States: Arizona Public Services Electrical Transmission Line Relocation, Alternative 3 DEIS, National Forest Land Ownership.

- **Category:** government
- **Website:** https://services5.arcgis.com/OCY4MgI6bGqUzBPm/arcgis/rest/services
- **API:** https://services5.arcgis.com/OCY4MgI6bGqUzBPm/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by MPD GIS

`government.usgis_mpd_gis_ocy4mg_services.list` · `GET /services` · passed 3/3 live tests, ~2335 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mpd_gis_ocy4mg_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Arizona Public Services Electrical Transmission Line Relocation (MPD GIS)

`government.usgis_mpd_gis_ocy4mg_top1.get` · `GET /services/Arizona_Public_Services_Electrical_Transmission_Line_Relocation/FeatureServer/0/query` · passed 3/3 live tests, ~64 ms

Preliminary alternative features representing the APS electrical transmission relocation for the Verde Reservoirs Sediment Mitigation Project (VRSMP) Draft Environmental Impact Statement (EIS) web map application embedded on the virtual public meeting website.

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
  "action": "government.usgis_mpd_gis_ocy4mg_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Alternative 3 DEIS (MPD GIS)

`government.usgis_mpd_gis_ocy4mg_top2.get` · `GET /services/Alternative_3_DEIS/FeatureServer/0/query` · passed 3/3 live tests, ~61 ms

Alternative 3 features for the Verde Reservoirs Sediment Mitigation Project (VRSMP) Draft Environmental Impact Statement (EIS) web map application embedded on the virtual public meeting website.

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
  "action": "government.usgis_mpd_gis_ocy4mg_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### National Forest Land Ownership (MPD GIS)

`government.usgis_mpd_gis_ocy4mg_top3.get` · `GET /services/National_Forest_Land_Ownership/FeatureServer/0/query` · passed 3/3 live tests, ~54 ms

Forest Service land ownership data supporting the Environmental Impact Statement (EIS) for the Verde Reservoirs Sediment Mitigation Program (VRSMP) to manage sediment and water supply operations along the Verde River, Arizona. Base data for the virtual public meeting web map.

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
  "action": "government.usgis_mpd_gis_ocy4mg_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by MPD GIS

`government.usgis_mpd_gis_ocy4mg_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Arizona_Public_Services_Electrical_Transmission_Line_Relocation"` |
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
  "action": "government.usgis_mpd_gis_ocy4mg_rows.get",
  "inputs": {
    "service": "Arizona_Public_Services_Electrical_Transmission_Line_Relocation",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

