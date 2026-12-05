# Harford County Maryland Department of Planning and Zoning

Public records and map data published by Harford County Maryland Department of Planning and Zoning in the United States: Development Envelope, Zoning Designations, Enterprise Zones.

- **Category:** government
- **Website:** https://services.arcgis.com/q8r0H9SbF6PzNpYE/arcgis/rest/services
- **API:** https://services.arcgis.com/q8r0H9SbF6PzNpYE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Harford County Maryland Department of…

`government.usgis_harford_county_services.list` · `GET /services` · passed 3/3 live tests, ~517 ms

List the map data services published by Harford County Maryland Department of Planning and Zoning

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_harford_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Development Envelope (Harford County Maryland Department of Planning and Zoning)

`government.usgis_harford_county_top1.get` · `GET /services/DevelopmentEnvelope/FeatureServer/0/query` · passed 3/3 live tests, ~173 ms

Development Envelope, Harford County, Maryland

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
  "action": "government.usgis_harford_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning Designations (Harford County Maryland Department of Planning and Zoning)

`government.usgis_harford_county_top2.get` · `GET /services/2017Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~207 ms

Harford County Maryland 2025 Zoning Classifications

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
  "action": "government.usgis_harford_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Enterprise Zones (Harford County Maryland Department of Planning and Zoning)

`government.usgis_harford_county_top3.get` · `GET /services/EnterpriseZones/FeatureServer/0/query` · passed 3/3 live tests, ~181 ms

Harford County Maryland Enterprise Zones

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
  "action": "government.usgis_harford_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Harford County Maryland Department …

`government.usgis_harford_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~129 ms

Get rows from any data layer published by Harford County Maryland Department of Planning and Zoning

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DevelopmentEnvelope"` |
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
  "action": "government.usgis_harford_county_rows.get",
  "inputs": {
    "service": "DevelopmentEnvelope",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

