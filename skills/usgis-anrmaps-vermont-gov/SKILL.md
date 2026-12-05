# Vermont Department of Housing and Community Development (DHCH)

Public records and map data published by Vermont Department of Housing and Community Development (DHCH) in the United States: ANR Lands Dataset (Parcel), Fishing Access Areas, Private Wells.

- **Category:** government
- **Website:** https://anrmaps.vermont.gov/arcgis/rest/services
- **API:** https://anrmaps.vermont.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Vermont Department of Housing and Com…

`government.usgis_anrmaps_vermon_services.list` · `GET /services` · passed 3/3 live tests, ~57 ms

List the map data services published by Vermont Department of Housing and Community Development (DHCH)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_anrmaps_vermon_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ANR Lands Dataset (Parcel) (Vermont Department of Housing and Community Devel…

`government.usgis_anrmaps_vermon_top1.get` · `GET /services/Open_Data/OPENDATA_ANR_CADASTRAL_SP_NOCACHE_v2/MapServer/43/query` · passed 3/3 live tests, ~177 ms

Identify legal interest in lands (fee and non-fee) held by the three departments within the Vermont Agency of Natural Resources (Department of Forests, Parks, and Recreation, Fish and Wildlife Department, and Department of Environmental Conservation). This information is derived from the ANR Enterpr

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
  "action": "government.usgis_anrmaps_vermon_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fishing Access Areas (Vermont Department of Housing and Community Development…

`government.usgis_anrmaps_vermon_top2.get` · `GET /services/Open_Data/OPENDATA_ANR_TOURISM_SP_NOCACHE_v2/MapServer/0/query` · passed 3/3 live tests, ~92 ms

Identify Fishing Access Areas managed by the Vermont Fish & Wildlife Department.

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
  "action": "government.usgis_anrmaps_vermon_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Private Wells (Vermont Department of Housing and Community Development (DHCH))

`government.usgis_anrmaps_vermon_top3.get` · `GET /services/Open_Data/OPENDATA_ANR_WATER_SP_NOCACHE_v2/MapServer/163/query` · passed 3/3 live tests, ~149 ms

Assist the VT Agency of Natural Resources and Water Well Advisory Committee address well drilling and groundwater issues. The database is the result of the Water Well Driller Licensing Rule. The rule is adopted under the authority of 10 Vermont Statutes Annotated (V.S.A.) �1390-1410. The purpose of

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
  "action": "government.usgis_anrmaps_vermon_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://anrmaps.vermont.gov.

