# Ogden City GIS UDOT ChargeHub ChargePoint PlugShare Google Maps

Public records and map data published by Ogden City GIS UDOT ChargeHub ChargePoint PlugShare Google Maps in the United States: Lester Park External WFL1, 2019 Ogden School Students WFL1, Southeast Ogden Crime and Traffic Accidents WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/5bEsxSBu0dtu5rkP/arcgis/rest/services
- **API:** https://services.arcgis.com/5bEsxSBu0dtu5rkP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ogden City GIS UDOT ChargeHub ChargeP…

`government.usgis_ogden_city_gis_services.list` · `GET /services` · passed 3/3 live tests, ~953 ms

List the map data services published by Ogden City GIS UDOT ChargeHub ChargePoint PlugShare Google Maps

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ogden_city_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lester Park External WFL1 (Ogden City GIS UDOT ChargeHub ChargePoint PlugShar…

`government.usgis_ogden_city_gis_top1.get` · `GET /services/Lester_Park_External_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~89 ms

Lester Park AOI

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
  "action": "government.usgis_ogden_city_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2019 Ogden School Students WFL1 (Ogden City GIS UDOT ChargeHub ChargePoint Pl…

`government.usgis_ogden_city_gis_top2.get` · `GET /services/2019_Ogden_School_Students_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~674 ms

Geocoded residencies of students, grades 1 - 6, demarcated by type of enrollment (private, public, charter) for the year 2019/2020.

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
  "action": "government.usgis_ogden_city_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Southeast Ogden Crime and Traffic Accidents WFL1 (Ogden City GIS UDOT ChargeH…

`government.usgis_ogden_city_gis_top3.get` · `GET /services/Southeast_Ogden_Crime_and_Traffic_Accidents_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

Southeast Ogden Crime and Traffic Accidents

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
  "action": "government.usgis_ogden_city_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ogden City GIS UDOT ChargeHub Charg…

`government.usgis_ogden_city_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~622 ms

Get rows from any data layer published by Ogden City GIS UDOT ChargeHub ChargePoint PlugShare Google Maps

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Lester_Park_External_WFL1"` |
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
  "action": "government.usgis_ogden_city_gis_rows.get",
  "inputs": {
    "service": "Lester_Park_External_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

