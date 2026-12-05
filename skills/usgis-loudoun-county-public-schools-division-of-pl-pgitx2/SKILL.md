# Loudoun County Public Schools Division of Planning GIS Services

Public records and map data published by Loudoun County Public Schools Division of Planning GIS Services in the United States: LCPSSitesAGOL, pz cntyAGOL, eszonesAGOL.

- **Category:** government
- **Website:** https://services3.arcgis.com/PgITX2Sy39aYHLDV/arcgis/rest/services
- **API:** https://services3.arcgis.com/PgITX2Sy39aYHLDV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Loudoun County Public Schools Divisio…

`government.usgis_loudoun_county_services.list` · `GET /services` · passed 3/3 live tests, ~120 ms

List the map data services published by Loudoun County Public Schools Division of Planning GIS Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_loudoun_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### LCPSSitesAGOL (Loudoun County Public Schools Division of Planning GIS Services)

`government.usgis_loudoun_county_top1.get` · `GET /services/LCPSsitesAGOL/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

School site records for Loudoun County Public Schools with facility and capacity attributes used for planning and reference.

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
  "action": "government.usgis_loudoun_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Pz cntyAGOL (Loudoun County Public Schools Division of Planning GIS Services)

`government.usgis_loudoun_county_top2.get` · `GET /services/pz_cntyAGOL/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

Planning zone boundaries and student count information for Loudoun County Public Schools attendance area planning and school boundary updates.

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
  "action": "government.usgis_loudoun_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EszonesAGOL (Loudoun County Public Schools Division of Planning GIS Services)

`government.usgis_loudoun_county_top3.get` · `GET /services/eszonesAGOL/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Elementary school attendance zone boundaries for Loudoun County Public Schools in Virginia. The service supports school planning, boundary management, and map display.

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
  "action": "government.usgis_loudoun_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Loudoun County Public Schools Divis…

`government.usgis_loudoun_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by Loudoun County Public Schools Division of Planning GIS Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"LCPSsitesAGOL"` |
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
  "action": "government.usgis_loudoun_county_rows.get",
  "inputs": {
    "service": "LCPSsitesAGOL",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

