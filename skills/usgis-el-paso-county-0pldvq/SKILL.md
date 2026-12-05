# El Paso County

Public records and map data published by El Paso County in the United States: PPACG Parcels (2025), PPRTA Boundary, PPACG Regional Transportation Projects.

- **Category:** government
- **Website:** https://services1.arcgis.com/0plDVQODvYjBRQXP/arcgis/rest/services
- **API:** https://services1.arcgis.com/0plDVQODvYjBRQXP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### PPACG Parcels (2025) (El Paso County)

`government.usgis_el_paso_county_top1.get` · `GET /services/PPACG_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

The Parcels feature layer is a polygon model of residential, commercial, and civic land use parcels within the Pikes Peak Area Council of Governments (PPACG) region, and was primarily developed to help with regional planning and mapping projects related to these features.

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
  "action": "government.usgis_el_paso_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PPRTA Boundary (El Paso County)

`government.usgis_el_paso_county_top2.get` · `GET /services/PPRTA_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

The PPRTA Boundary feature layer is a polygon model of the Pikes Peak Rural Transportation Authority (PPRTA) boundary, which is defined by the 2005 extent of unincorporated El Paso county, and the municipal areas of Colorado Springs, Manitou Springs, Green Mountain Falls, Calhan, and Ramah, and was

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
  "action": "government.usgis_el_paso_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PPACG Regional Transportation Projects (El Paso County)

`government.usgis_el_paso_county_top3.get` · `GET /services/PPACG_Regional_Transportation_Projects/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

The Regional Transportation Projects feature layer is a multipoint and polyline model of transportation infrastructure projects included in the Pikes Peak Area Council of Governments (PPACG) Long Range Transportation Plan (LRTP), the supporting short-range Transportation Improvement Program (TIP), a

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
  "action": "government.usgis_el_paso_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by El Paso County

`government.usgis_el_paso_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PPACG_Parcels"` |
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
  "action": "government.usgis_el_paso_county_rows.get",
  "inputs": {
    "service": "PPACG_Parcels",
    "layer": 0,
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

- `/services`: failed live test: unstable response shape

