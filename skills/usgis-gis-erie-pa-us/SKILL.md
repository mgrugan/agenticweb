# gis.erie.pa.us

Public records and map data published by gis.erie.pa.us in the United States: City Boundary, Planning Neighborhood Boundaries, Elementary School District Lines.

- **Category:** government
- **Website:** https://gis.erie.pa.us/server/rest/services
- **API:** https://gis.erie.pa.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.erie.pa.us

`government.usgis_gis_erie_pa_us_services.list` · `GET /services` · passed 3/3 live tests, ~70 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_erie_pa_us_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Boundary (gis.erie.pa.us)

`government.usgis_gis_erie_pa_us_top1.get` · `GET /services/Hosted/City_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Hosted feature layer contains the City of Erie boundary polygon based on the parcel data managed by Erie County, PA. Last updated June 11, 2024.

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
  "action": "government.usgis_gis_erie_pa_us_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Planning Neighborhood Boundaries (gis.erie.pa.us)

`government.usgis_gis_erie_pa_us_top2.get` · `GET /services/Hosted/Planning_Neighborhood_Update/FeatureServer/0/query` · passed 3/3 live tests, ~40 ms

Feature layer shows the Planning Neighborhoods in the City of Erie.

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
  "action": "government.usgis_gis_erie_pa_us_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Elementary School District Lines (gis.erie.pa.us)

`government.usgis_gis_erie_pa_us_top3.get` · `GET /services/Hosted/Elementary_School_District_Lines/FeatureServer/0/query` · passed 3/3 live tests, ~43 ms

Layers shows the Elementary School District Boundary Lines within the City of Erie.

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
  "action": "government.usgis_gis_erie_pa_us_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.erie.pa.us.

