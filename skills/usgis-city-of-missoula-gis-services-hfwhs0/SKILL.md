# City of Missoula - GIS Services

Public records and map data published by City of Missoula - GIS Services in the United States: Zoning and Land Use mso, Historic Preservation mso, Sanitary Sewer mso.

- **Category:** government
- **Website:** https://services.arcgis.com/HfwHS0BxZBQ1E5DY/arcgis/rest/services
- **API:** https://services.arcgis.com/HfwHS0BxZBQ1E5DY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Missoula - GIS Services

`government.usgis_city_of_missou_services.list` · `GET /services` · passed 3/3 live tests, ~348 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_missou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning and Land Use mso (City of Missoula - GIS Services)

`government.usgis_city_of_missou_top1.get` · `GET /services/Zoning_and_Land_Use_mso/FeatureServer/4/query` · passed 3/3 live tests, ~152 ms

THIS SERVICE HAS BEEN DEPRECATED - Please use the service "Title 22 Zoning_mso" for current zoning. The service "Title 20 Zoning_mso" contains historic zoning. The service "Place Types_mso" contains current land use/place types data.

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
  "action": "government.usgis_city_of_missou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Historic Preservation mso (City of Missoula - GIS Services)

`government.usgis_city_of_missou_top2.get` · `GET /services/Historic_Preservation_mso/FeatureServer/0/query` · passed 3/3 live tests, ~170 ms

City of Missoula authoritative data service of Historic Preservation data for public mapping.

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
  "action": "government.usgis_city_of_missou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sanitary Sewer mso (City of Missoula - GIS Services)

`government.usgis_city_of_missou_top3.get` · `GET /services/Sanitary_Sewer_mso/FeatureServer/0/query` · passed 3/3 live tests, ~143 ms

City of Missoula authoritative data service for the sanitary sewer infrastructure connected to the municipal system. Data includes valves, manholes, tanks, lift stations, and mains. City-owned as well as infrastructure owned by others is shown.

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
  "action": "government.usgis_city_of_missou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Missoula - GIS Services

`government.usgis_city_of_missou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~134 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zoning_and_Land_Use_mso"` |
| `layer` | yes | integer | `4` |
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
  "action": "government.usgis_city_of_missou_rows.get",
  "inputs": {
    "service": "Zoning_and_Land_Use_mso",
    "layer": 4,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

