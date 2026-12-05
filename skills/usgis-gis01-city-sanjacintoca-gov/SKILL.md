# gis01.city.sanjacintoca.gov

Public records and map data published by gis01.city.sanjacintoca.gov in the United States: General Plan Land Use, Fire Hazard Zones, Fault Zones.

- **Category:** government
- **Website:** https://gis01.city.sanjacintoca.gov/server/rest/services
- **API:** https://gis01.city.sanjacintoca.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis01.city.sanjacintoca.gov

`government.usgis_gis01_city_san_services.list` · `GET /services` · passed 3/3 live tests, ~151 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis01_city_san_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### General Plan Land Use (gis01.city.sanjacintoca.gov)

`government.usgis_gis01_city_san_top1.get` · `GET /services/General_Plan_Land_Use/FeatureServer/5/query` · passed 3/3 live tests, ~229 ms

San Jacinto's General Plan Land Use Information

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
  "action": "government.usgis_gis01_city_san_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fire Hazard Zones (gis01.city.sanjacintoca.gov)

`government.usgis_gis01_city_san_top2.get` · `GET /services/Fire_Hazard_Zones/FeatureServer/13/query` · passed 3/3 live tests, ~333 ms

San Jacinto's fire hazard zones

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
  "action": "government.usgis_gis01_city_san_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fault Zones (gis01.city.sanjacintoca.gov)

`government.usgis_gis01_city_san_top3.get` · `GET /services/Fault_Zones/FeatureServer/15/query` · passed 3/3 live tests, ~265 ms

The purpose of this data layer is to show all known fault zones in San Jacinto,CA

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
  "action": "government.usgis_gis01_city_san_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis01.city.sanjacintoca.gov

`government.usgis_gis01_city_san_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~70 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"General_Plan_Land_Use"` |
| `layer` | yes | integer | `5` |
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
  "action": "government.usgis_gis01_city_san_rows.get",
  "inputs": {
    "service": "General_Plan_Land_Use",
    "layer": 5,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis01.city.sanjacintoca.gov.

