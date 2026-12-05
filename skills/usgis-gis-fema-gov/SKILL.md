# FEMA NSS

Public records and map data published by FEMA NSS in the United States: FEMA - National Shelter System Facilities, National Shelter System Facilities - Shelter Locations, Open Pharmacies - Rx Open.

- **Category:** government
- **Website:** https://gis.fema.gov/arcgis/rest/services
- **API:** https://gis.fema.gov/arcgis/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FEMA NSS

`government.usgis_gis_fema_services.list` · `GET /services` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_fema_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FEMA - National Shelter System Facilities (FEMA NSS)

`government.usgis_gis_fema_top1.get` · `GET /services/NSS/FEMA_NSS/MapServer/0/query` · passed 3/3 live tests, ~233 ms

The National Shelter System feature class contains facilities that can house individuals in the event of an issued evacuation for the facilities area.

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
  "action": "government.usgis_gis_fema_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### National Shelter System Facilities - Shelter Locations (FEMA NSS)

`government.usgis_gis_fema_top2.get` · `GET /services/NSS/FEMA_NSS/FeatureServer/0/query` · passed 3/3 live tests, ~260 ms

This layer contains shelter facilities for the Homeland Infrastructure Foundation-Level Data (HIFLD) database https://gii.dhs.gov/HIFLD.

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
  "action": "government.usgis_gis_fema_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Open Pharmacies - Rx Open (FEMA NSS)

`government.usgis_gis_fema_top3.get` · `GET /services/Partner/Pharmacy_Status/MapServer/0/query` · passed 3/3 live tests, ~1242 ms

FEMA feature service which displays pharmacy operational status based on data from healthcareready.org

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
  "action": "government.usgis_gis_fema_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.fema.gov.

