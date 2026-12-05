# City of Buffalo. Management Information Systems Division of GIS.

Public records and map data published by City of Buffalo. Management Information Systems Division of GIS. in the United States: Buffalo Business Forward Directory, City of Buffalo Boundary, Council Districts.

- **Category:** government
- **Website:** https://services8.arcgis.com/BMPgiPHUrkqJdtki/arcgis/rest/services
- **API:** https://services8.arcgis.com/BMPgiPHUrkqJdtki/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Buffalo. Management Informati…

`government.usgis_city_of_buffal_services.list` · `GET /services` · passed 3/3 live tests, ~142 ms

List the map data services published by City of Buffalo. Management Information Systems Division of GIS.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_buffal_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Buffalo Boundary (City of Buffalo. Management Information Systems Div…

`government.usgis_city_of_buffal_top2.get` · `GET /services/City_of_Buffalo_Boundary/FeatureServer/95/query` · passed 3/3 live tests, ~61 ms

A polygon layer showing the boundary of the City of Buffalo, New York, for reference, mapping, and municipal GIS workflows.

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
  "action": "government.usgis_city_of_buffal_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Council Districts (City of Buffalo. Management Information Systems Division o…

`government.usgis_city_of_buffal_top3.get` · `GET /services/Council_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Polygon boundaries for all Common Council Districts in the City of Buffalo.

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
  "action": "government.usgis_city_of_buffal_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/Open_Business_Listing_View/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

