# Arkansas GIS Office

Public records and map data published by Arkansas GIS Office in the United States: Parcel Centroid- County Assessor Mapping Program (point), Road Centerline File, Arkansas Oil and Gas Wells.

- **Category:** government
- **Website:** https://gis.arkansas.gov/arcgis/rest/services
- **API:** https://gis.arkansas.gov/arcgis/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arkansas GIS Office

`government.usgis_gis_arkansas_services.list` · `GET /services` · passed 3/3 live tests, ~666 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_arkansas_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Centroid- County Assessor Mapping Program (point) (Arkansas GIS Office)

`government.usgis_gis_arkansas_top1.get` · `GET /services/FEATURESERVICES/Planning_Cadastre/FeatureServer/0/query` · passed 3/3 live tests, ~48 ms

This dataset contains point features representing the approximate location of tax parcels contained in County Assessor tax rolls. Individual county data was integrated into this statewide publication by the Arkansas Geographic Information Systems Office (AGISO). The Computer Aided Mass Appraisal (CA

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
  "action": "government.usgis_gis_arkansas_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Centerline File (Arkansas GIS Office)

`government.usgis_gis_arkansas_top2.get` · `GET /services/FEATURESERVICES/Transportation/FeatureServer/0/query` · passed 3/3 live tests, ~418 ms

This dataset contains line features which represent the road centerline of all clearly defined passages through which a vehicle may travel. The features in this dataset have been accepted as meeting or exceeding the requirements set forth in the Arkansas Centerline File (ACF) Standard, although some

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
  "action": "government.usgis_gis_arkansas_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Arkansas Oil and Gas Wells (Arkansas GIS Office)

`government.usgis_gis_arkansas_top3.get` · `GET /services/FEATURESERVICES/Utilities/FeatureServer/0/query` · passed 3/3 live tests, ~446 ms

This dataset represents the location and description of oil and gas wells within the State of Arkansas that have been mapped. Unmapped Wells are not represented in this dataset and are available in the original database with Section Township Range information. This dataset was processed from an Acce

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
  "action": "government.usgis_gis_arkansas_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.arkansas.gov.

