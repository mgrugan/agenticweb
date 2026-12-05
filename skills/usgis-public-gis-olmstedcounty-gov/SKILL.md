# Olmsted County GIS

Public records and map data published by Olmsted County GIS in the United States: Olmsted County Geographic Boundaries, Olmsted County Parcels Composite, Olmsted County Centerlines.

- **Category:** government
- **Website:** https://public.gis.olmstedcounty.gov/arcgis/rest/services
- **API:** https://public.gis.olmstedcounty.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Olmsted County GIS

`government.usgis_public_gis_olm_services.list` · `GET /services` · passed 3/3 live tests, ~53 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_public_gis_olm_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Olmsted County Geographic Boundaries (Olmsted County GIS)

`government.usgis_public_gis_olm_top1.get` · `GET /services/AGOL_Open_Data/Olmsted_Geographic_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~475 ms

Olmsted County, Minnesota: City Limits, Townships, Township Sections, and County Boundary (referencing GISSQLProd GIS_Publication through the ArcGIS Server)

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
  "action": "government.usgis_public_gis_olm_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Olmsted County Parcels Composite (Olmsted County GIS)

`government.usgis_public_gis_olm_top2.get` · `GET /services/AGOL_Open_Data/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~1176 ms

Olmsted County Parcels Composite is connected to the Olmsted County ArcGIS Rest End Point; "Item updated" may not reflect the true data date.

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
  "action": "government.usgis_public_gis_olm_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Olmsted County Centerlines (Olmsted County GIS)

`government.usgis_public_gis_olm_top3.get` · `GET /services/General_Land_Info_OlmstedCountyMN/MapServer/0/query` · passed 3/3 live tests, ~95 ms

Olmsted County Centerlines is connected to Olmsted County ArcGIS Server Rest End Point; "Item updated" may not reflect the true data date.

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
  "action": "government.usgis_public_gis_olm_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://public.gis.olmstedcounty.gov.

