# Southwest Florida Water Management District

Public records and map data published by Southwest Florida Water Management District in the United States: Tampa Bay Seagrass (2016), Tidal Creeks - Contours, Tampa Bay Wetlands (1950s).

- **Category:** government
- **Website:** https://gis.waterinstitute.usf.edu/arcgis/rest/services
- **API:** https://gis.waterinstitute.usf.edu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Southwest Florida Water Management Di…

`government.usgis_gis_waterinsti_services.list` · `GET /services` · passed 3/3 live tests, ~55 ms

List the map data services published by Southwest Florida Water Management District

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_waterinsti_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tampa Bay Seagrass (2016) (Southwest Florida Water Management District)

`government.usgis_gis_waterinsti_top1.get` · `GET /services/Atlases/TampaBay/MapServer/17/query` · passed 3/3 live tests, ~480 ms

Seagrass data within Tampa Bay in 2016.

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
  "action": "government.usgis_gis_waterinsti_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tidal Creeks - Contours (Southwest Florida Water Management District)

`government.usgis_gis_waterinsti_top2.get` · `GET /services/Maps/TidalCreeks/MapServer/0/query` · passed 3/3 live tests, ~537 ms

1-foot contours for tidal creeks in the Tampa Bay, Sarasota and Charlotte Harbor coastal areas.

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
  "action": "government.usgis_gis_waterinsti_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tampa Bay Wetlands (1950s) (Southwest Florida Water Management District)

`government.usgis_gis_waterinsti_top3.get` · `GET /services/Maps/TampaBay_HistoricWetlands/MapServer/0/query` · passed 3/3 live tests, ~871 ms

Freshwater wetland features located within the Tampa Bay Estuary watershed and Manatee County during the time period of 1948-1958.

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
  "action": "government.usgis_gis_waterinsti_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.waterinstitute.usf.edu.

