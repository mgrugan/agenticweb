# Alachua County Property Appraiser

Public records and map data published by Alachua County Property Appraiser in the United States: PLC Projects, PLC Boardmembers Webmap WFL1, Sherouse Flowers2.

- **Category:** government
- **Website:** https://services6.arcgis.com/qJtExs7U8OgJ4tSe/arcgis/rest/services
- **API:** https://services6.arcgis.com/qJtExs7U8OgJ4tSe/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Alachua County Property Appraiser

`government.usgis_alachua_county_services.list` · `GET /services` · passed 3/3 live tests, ~184 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_alachua_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PLC Projects (Alachua County Property Appraiser)

`government.usgis_alachua_county_top1.get` · `GET /services/PLC_Projects/FeatureServer/26/query` · passed 3/3 live tests, ~124 ms

PLC Projects, published by Alachua County Property Appraiser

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
  "action": "government.usgis_alachua_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PLC Boardmembers Webmap WFL1 (Alachua County Property Appraiser)

`government.usgis_alachua_county_top2.get` · `GET /services/PLC_Boardmembers_Webmap_WFL1/FeatureServer/4037/query` · passed 3/3 live tests, ~64 ms

PLC Boardmembers Webmap WFL1, published by Alachua County Property Appraiser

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
  "action": "government.usgis_alachua_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sherouse Flowers2 (Alachua County Property Appraiser)

`government.usgis_alachua_county_top3.get` · `GET /services/Sherouse_Flowers2/FeatureServer/5730/query` · passed 3/3 live tests, ~91 ms

This parcel data set allows for land base record management for Ad valorem tax purposes mandated by the Florida constitution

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
  "action": "government.usgis_alachua_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Alachua County Property Appraiser

`government.usgis_alachua_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~24 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PLC_Projects"` |
| `layer` | yes | integer | `26` |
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
  "action": "government.usgis_alachua_county_rows.get",
  "inputs": {
    "service": "PLC_Projects",
    "layer": 26,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

