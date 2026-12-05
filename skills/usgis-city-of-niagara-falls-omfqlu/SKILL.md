# City of Niagara Falls

Public records and map data published by City of Niagara Falls in the United States: Niagara Falls City Facilities, Niagara Falls Election Polling Stations, Niagara Falls Licenses.

- **Category:** government
- **Website:** https://services9.arcgis.com/oMFQlUUrLd1Uh1bd/arcgis/rest/services
- **API:** https://services9.arcgis.com/oMFQlUUrLd1Uh1bd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Niagara Falls

`government.usgis_city_of_niagar_services.list` · `GET /services` · passed 3/3 live tests, ~441 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_niagar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Niagara Falls City Facilities (City of Niagara Falls)

`government.usgis_city_of_niagar_top1.get` · `GET /services/Niagara_Falls_City_Facilities/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

This view shows all properties where the City has an affiliation as either owner, leaser or operations custodian. It joins data from parcels and the City Properties database.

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
  "action": "government.usgis_city_of_niagar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Niagara Falls Election Polling Stations (City of Niagara Falls)

`government.usgis_city_of_niagar_top2.get` · `GET /services/Niagara_Falls_Election_Polling_Stations/FeatureServer/0/query` · passed 3/3 live tests, ~65 ms

This spatial data set contains points representing the polling stations for the City of Niagara Falls.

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
  "action": "government.usgis_city_of_niagar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Niagara Falls Licenses (City of Niagara Falls)

`government.usgis_city_of_niagar_top3.get` · `GET /services/Niagara_Falls_Licenses/FeatureServer/0/query` · passed 3/3 live tests, ~172 ms

This spatial dataset contains parcels representing currently active licenses with a status of Issued, and includes license types of Amusement, Camping, Exhibit, Lodging House, Refreshment cars and trucks, Restaurants and Tourist Establishments.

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
  "action": "government.usgis_city_of_niagar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Niagara Falls

`government.usgis_city_of_niagar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Niagara_Falls_City_Facilities"` |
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
  "action": "government.usgis_city_of_niagar_rows.get",
  "inputs": {
    "service": "Niagara_Falls_City_Facilities",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

