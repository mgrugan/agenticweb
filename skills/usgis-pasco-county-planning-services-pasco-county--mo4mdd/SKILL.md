# Pasco County Planning Services & Pasco County IT/GIS.

Public records and map data published by Pasco County Planning Services & Pasco County IT/GIS. in the United States: High Taffic Roads With Bike Lanes, Conflict Zoning Conversions 9 10 2026, Proposed FLUM 9 10 2026.

- **Category:** government
- **Website:** https://services6.arcgis.com/Mo4MddfRHpFwT7UF/arcgis/rest/services
- **API:** https://services6.arcgis.com/Mo4MddfRHpFwT7UF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pasco County Planning Services & Pasc…

`government.usgis_pasco_county_p_services.list` · `GET /services` · passed 3/3 live tests, ~1314 ms

List the map data services published by Pasco County Planning Services & Pasco County IT/GIS.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pasco_county_p_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### High Taffic Roads With Bike Lanes (Pasco County Planning Services & Pasco Cou…

`government.usgis_pasco_county_p_top1.get` · `GET /services/High_Taffic_Roads_With_Bike_Lanes/FeatureServer/1/query` · passed 3/3 live tests, ~42 ms

A designated bike lane is a stripe-separated portion of the roadway that is designated by pavement markings and/or signs for the preferential use of bicycles. These features of the roadway will not break at intersections or on bridges. This data is required for all non-limited access highways, inclu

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
  "action": "government.usgis_pasco_county_p_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Conflict Zoning Conversions 9 10 2026 (Pasco County Planning Services & Pasco…

`government.usgis_pasco_county_p_top2.get` · `GET /services/Conflict_Zoning_Conversions_9_10_2026/FeatureServer/0/query` · passed 3/3 live tests, ~51 ms

Cadastral map of polygon features reflecting property boundaries of Real Property in Pasco County, Florida as described in the tax roll legal description.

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
  "action": "government.usgis_pasco_county_p_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Proposed FLUM 9 10 2026 (Pasco County Planning Services & Pasco County IT/GIS.)

`government.usgis_pasco_county_p_top3.get` · `GET /services/Proposed_FLUM_9_10_2026/FeatureServer/0/query` · passed 3/3 live tests, ~48 ms

Proposed Future Land Use data updated 12-11-2025. Received data from Hayat Mazili with Pasco County Planning Services.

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
  "action": "government.usgis_pasco_county_p_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pasco County Planning Services & Pa…

`government.usgis_pasco_county_p_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~5 ms

Get rows from any data layer published by Pasco County Planning Services & Pasco County IT/GIS.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"High_Taffic_Roads_With_Bike_Lanes"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_pasco_county_p_rows.get",
  "inputs": {
    "service": "High_Taffic_Roads_With_Bike_Lanes",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

