# City of Duluth GIS Office

Public records and map data published by City of Duluth GIS Office in the United States: Neighborhoods Duluth, Mapped Crimes view, CSC Crimes 2.

- **Category:** government
- **Website:** https://services.arcgis.com/DgKyOSWnVuXUe0Jp/arcgis/rest/services
- **API:** https://services.arcgis.com/DgKyOSWnVuXUe0Jp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Duluth GIS Office

`government.usgis_city_of_duluth_services.list` · `GET /services` · passed 3/3 live tests, ~222 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_duluth_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Neighborhoods Duluth (City of Duluth GIS Office)

`government.usgis_city_of_duluth_top1.get` · `GET /services/Neighborhoods_Duluth/FeatureServer/0/query` · passed 3/3 live tests, ~186 ms

City of Duluth, Mn Neighborhood Boundaries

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
  "action": "government.usgis_city_of_duluth_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mapped Crimes view (City of Duluth GIS Office)

`government.usgis_city_of_duluth_top2.get` · `GET /services/Mapped_Crimes_view/FeatureServer/0/query` · passed 3/3 live tests, ~134 ms

Mapped crimes within the City of Duluth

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
  "action": "government.usgis_city_of_duluth_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CSC Crimes 2 (City of Duluth GIS Office)

`government.usgis_city_of_duluth_top3.get` · `GET /services/CSC_Crimes_2/FeatureServer/0/query` · passed 3/3 live tests, ~142 ms

New Crime mapping data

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
  "action": "government.usgis_city_of_duluth_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Duluth GIS Office

`government.usgis_city_of_duluth_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Neighborhoods_Duluth"` |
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
  "action": "government.usgis_city_of_duluth_rows.get",
  "inputs": {
    "service": "Neighborhoods_Duluth",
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

