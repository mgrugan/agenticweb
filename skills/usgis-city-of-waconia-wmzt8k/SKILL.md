# City of Waconia

Public records and map data published by City of Waconia in the United States: Waste Locations View, Open Data Parcels, Environmental | Sites.

- **Category:** government
- **Website:** https://services.arcgis.com/wMZT8kNwa6tOxhKg/arcgis/rest/services
- **API:** https://services.arcgis.com/wMZT8kNwa6tOxhKg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Waconia

`government.usgis_city_of_waconi_services.list` · `GET /services` · passed 3/3 live tests, ~1016 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_waconi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Waste Locations View (City of Waconia)

`government.usgis_city_of_waconi_top1.get` · `GET /services/Waste_Locations_View/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

Waste locations across the southwest metro and what waste items that they accept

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
  "action": "government.usgis_city_of_waconi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Open Data Parcels (City of Waconia)

`government.usgis_city_of_waconi_top2.get` · `GET /services/Open_Data_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~172 ms

Parcel data was developed for location and geocoding purposes. The attributes of the parcel data are in the MetroGIS Standard format.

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
  "action": "government.usgis_city_of_waconi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Environmental | Sites (City of Waconia)

`government.usgis_city_of_waconi_top3.get` · `GET /services/Environmental_Sites/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Location of Environmental locations in Carver County. Environmental Centers, Eco-Sites, and Drop-Offs.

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
  "action": "government.usgis_city_of_waconi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Waconia

`government.usgis_city_of_waconi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~104 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Waste_Locations_View"` |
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
  "action": "government.usgis_city_of_waconi_rows.get",
  "inputs": {
    "service": "Waste_Locations_View",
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

