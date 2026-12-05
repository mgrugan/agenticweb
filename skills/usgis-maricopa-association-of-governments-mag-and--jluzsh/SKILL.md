# Maricopa Association of Governments (MAG) and the MAG member agencies

Public records and map data published by Maricopa Association of Governments (MAG) and the MAG member agencies in the United States: Trash Zones, Reclaimed Water, Study Area Boundaries.

- **Category:** government
- **Website:** https://services1.arcgis.com/JLuzSHjNrLL4Okwb/arcgis/rest/services
- **API:** https://services1.arcgis.com/JLuzSHjNrLL4Okwb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Maricopa Association of Governments (…

`government.usgis_maricopa_assoc_services.list` · `GET /services` · passed 3/3 live tests, ~232 ms

List the map data services published by Maricopa Association of Governments (MAG) and the MAG member agencies

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maricopa_assoc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Reclaimed Water (Maricopa Association of Governments (MAG) and the MAG member…

`government.usgis_maricopa_assoc_top2.get` · `GET /services/Reclaimed_Water/FeatureServer/0/query` · passed 3/3 live tests, ~171 ms

Reclaimed water users and underground storage facilities in Gilbert, Arizona.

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
  "action": "government.usgis_maricopa_assoc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Trash_Zones/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Study_Area_Boundaries/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

