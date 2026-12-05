# gis.traviscountytx.gov

Public records and map data published by gis.traviscountytx.gov in the United States: Black-capped Vireo Habitat, TCEQ Water Districts, Sheriff's Office Response Districts.

- **Category:** government
- **Website:** https://gis.traviscountytx.gov/server1/rest/services
- **API:** https://gis.traviscountytx.gov/server1/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.traviscountytx.gov

`government.usgis_gis_traviscoun_services.list` · `GET /services` · passed 3/3 live tests, ~96 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_traviscoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Black-capped Vireo Habitat (gis.traviscountytx.gov)

`government.usgis_gis_traviscoun_top1.get` · `GET /services/BCP_BCCP/Habitat_areas/MapServer/0/query` · passed 3/3 live tests, ~96 ms

Black-capped Vireo Habitat Fee Zone (1996)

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
  "action": "government.usgis_gis_traviscoun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TCEQ Water Districts (gis.traviscountytx.gov)

`government.usgis_gis_traviscoun_top2.get` · `GET /services/Services_and_Facilities/Water_Providers/MapServer/0/query` · passed 3/3 live tests, ~73 ms

Travis County TCEQ Water Utility Districts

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
  "action": "government.usgis_gis_traviscoun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sheriff's Office Response Districts (gis.traviscountytx.gov)

`government.usgis_gis_traviscoun_top3.get` · `GET /services/Boundaries_and_Jurisdictions/Travis_County_Sheriff_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Sheriff's Office Response Districts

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
  "action": "government.usgis_gis_traviscoun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.traviscountytx.gov.

