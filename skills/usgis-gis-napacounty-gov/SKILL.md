# gis.napacounty.gov

Public records and map data published by gis.napacounty.gov in the United States: Supervisor Districts, Extreme Rainfall Contours, Fire Protection Providers.

- **Category:** government
- **Website:** https://gis.napacounty.gov/arcgis/rest/services
- **API:** https://gis.napacounty.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.napacounty.gov

`government.usgis_gis_napacounty_services.list` · `GET /services` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_napacounty_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Supervisor Districts (gis.napacounty.gov)

`government.usgis_gis_napacounty_top1.get` · `GET /services/Hosted/Supervisor_Districts_2022/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

To show the extent of the Napa County boundary using the California Government Code 23128 descriptions.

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
  "action": "government.usgis_gis_napacounty_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Extreme Rainfall Contours (gis.napacounty.gov)

`government.usgis_gis_napacounty_top2.get` · `GET /services/Hosted/Extreme_Rainfall_Contours_master/FeatureServer/1/query` · passed 3/3 live tests, ~76 ms

24-hour Extreme Rainfall Contours (NOAA Atlas 14 Precipitation Frequency Estimates)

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
  "action": "government.usgis_gis_napacounty_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fire Protection Providers (gis.napacounty.gov)

`government.usgis_gis_napacounty_top3.get` · `GET /services/Hosted/Fire_Protection_Providers/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

To display fire protection jurisdictions in the County of Napa. Note the "jurisdiction" differs from response area. The jurisdiction identifies who is the primary responsible agency in a given area where a fire occurs.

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
  "action": "government.usgis_gis_napacounty_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.napacounty.gov.

