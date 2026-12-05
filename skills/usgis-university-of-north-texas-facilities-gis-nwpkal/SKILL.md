# University of North Texas Facilities GIS

Public records and map data published by University of North Texas Facilities GIS in the United States: Parking, Parking Spaces, Parking Lot Footprints.

- **Category:** government
- **Website:** https://services6.arcgis.com/nwPkaLXTDexHnmsW/arcgis/rest/services
- **API:** https://services6.arcgis.com/nwPkaLXTDexHnmsW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by University of North Texas Facilities GIS

`government.usgis_university_of_services.list` · `GET /services` · passed 3/3 live tests, ~193 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_university_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parking Lot Footprints (University of North Texas Facilities GIS)

`government.usgis_university_of_top3.get` · `GET /services/2024_Parking_WFL2/FeatureServer/0/query` · passed 3/3 live tests, ~191 ms

This layer defines the parking lot footprints and striping for the Parking Map and Campus Map.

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
  "action": "government.usgis_university_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/Parking/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Parking_Spaces/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

