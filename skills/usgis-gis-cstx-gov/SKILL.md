# gis.cstx.gov

Public records and map data published by gis.cstx.gov in the United States: Zoning, Rivers and Streams, TAMU Owned Property.

- **Category:** government
- **Website:** https://gis.cstx.gov/csgis/rest/services
- **API:** https://gis.cstx.gov/csgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.cstx.gov

`government.usgis_gis_cstx_services.list` · `GET /services` · passed 3/3 live tests, ~49 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_cstx_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning (gis.cstx.gov)

`government.usgis_gis_cstx_top1.get` · `GET /services/_OpenData/OpenData_PDS/MapServer/19/query` · passed 3/3 live tests, ~104 ms

Zoning for the City of College Station.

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
  "action": "government.usgis_gis_cstx_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TAMU Owned Property (gis.cstx.gov)

`government.usgis_gis_cstx_top3.get` · `GET /services/_OpenData/OpenData_PDS/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Texas A&M University owned properties.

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
  "action": "government.usgis_gis_cstx_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.cstx.gov.

## Not used

- `/services/_OpenData/OpenData_CityDataFiles/MapServer/0/query`: failed live test: site returned an error

