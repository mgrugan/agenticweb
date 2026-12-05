# Rafael Sanmiguel / Iliana Saraiva / City Ordinance No. 09-03

Public records and map data published by Rafael Sanmiguel / Iliana Saraiva / City Ordinance No. 09-03 in the United States: Miramar Boundary, MiramarZoning, Miramar COVID19 Testing Locations WFL1.

- **Category:** government
- **Website:** https://services6.arcgis.com/dAtAhTJ12QXYHJYN/arcgis/rest/services
- **API:** https://services6.arcgis.com/dAtAhTJ12QXYHJYN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Rafael Sanmiguel / Iliana Saraiva / C…

`government.usgis_rafael_sanmigu_services.list` · `GET /services` · passed 3/3 live tests, ~184 ms

List the map data services published by Rafael Sanmiguel / Iliana Saraiva / City Ordinance No. 09-03

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_rafael_sanmigu_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Miramar Boundary (Rafael Sanmiguel / Iliana Saraiva / City Ordinance No. 09-03)

`government.usgis_rafael_sanmigu_top1.get` · `GET /services/MiramarBndry/FeatureServer/1/query` · passed 3/3 live tests, ~135 ms

The boundary map layer is an integral part of the City of Miramar Community & Economic Development Dept. Geographic Information System. GIS data layers are accessed by personnel in some City departments for basic applications such as viewing, querying, and map output production. More advanced user a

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
  "action": "government.usgis_rafael_sanmigu_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MiramarZoning (Rafael Sanmiguel / Iliana Saraiva / City Ordinance No. 09-03)

`government.usgis_rafael_sanmigu_top2.get` · `GET /services/MiramarZoning/FeatureServer/7/query` · passed 3/3 live tests, ~73 ms

This data layer represents the zoning district boundaries for the City of Miramar, Broward County, FL. The mapped geographic area includes the 29.5 square mile. The zoning boundaries data layer is governed by ordinance and is only changed accordingly. Spatial coordinate system is Florida State Plan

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
  "action": "government.usgis_rafael_sanmigu_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Miramar COVID19 Testing Locations WFL1 (Rafael Sanmiguel / Iliana Saraiva / C…

`government.usgis_rafael_sanmigu_top3.get` · `GET /services/Miramar_COVID19_Testing_Locations_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Miramar COVID19 Testing Locations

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
  "action": "government.usgis_rafael_sanmigu_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Rafael Sanmiguel / Iliana Saraiva /…

`government.usgis_rafael_sanmigu_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by Rafael Sanmiguel / Iliana Saraiva / City Ordinance No. 09-03

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MiramarBndry"` |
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
  "action": "government.usgis_rafael_sanmigu_rows.get",
  "inputs": {
    "service": "MiramarBndry",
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

