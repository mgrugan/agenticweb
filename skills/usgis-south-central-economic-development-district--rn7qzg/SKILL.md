# South Central Economic Development District (SCEDD)

Public records and map data published by South Central Economic Development District (SCEDD) in the United States: SCEDD Parcel Data, Parcels Stamford Nebraska 2023.

- **Category:** government
- **Website:** https://services7.arcgis.com/RN7qZgb70CZgBPCl/arcgis/rest/services
- **API:** https://services7.arcgis.com/RN7qZgb70CZgBPCl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by South Central Economic Development Di…

`government.usgis_south_central_services.list` · `GET /services` · passed 3/3 live tests, ~175 ms

List the map data services published by South Central Economic Development District (SCEDD)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_south_central_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SCEDD Parcel Data (South Central Economic Development District (SCEDD))

`government.usgis_south_central_top1.get` · `GET /services/SCEDD_Parcel_Data/FeatureServer/0/query` · passed 3/3 live tests, ~168 ms

This feature layer contains parcel data for Central City, Merrick County, and the Village of Kenesaw, Adams County, Nebraska. The primary objective of this dataset is to support the SCEDD project, which involves developing a GIS-based application where users can click on a parcel and receive an auto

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
  "action": "government.usgis_south_central_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by South Central Economic Development …

`government.usgis_south_central_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~118 ms

Get rows from any data layer published by South Central Economic Development District (SCEDD)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SCEDD_Parcel_Data"` |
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
  "action": "government.usgis_south_central_rows.get",
  "inputs": {
    "service": "SCEDD_Parcel_Data",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/Parcels_Stamford_Nebraska_2023/FeatureServer/0/query`: failed live test: site returned an error

