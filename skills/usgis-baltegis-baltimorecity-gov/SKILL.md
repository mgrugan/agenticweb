# City of Baltimore. Baltimore City Police Department (BPD)

Public records and map data published by City of Baltimore. Baltimore City Police Department (BPD) in the United States: BPD Arrests, Zoning, Street Centerline (NG911).

- **Category:** government
- **Website:** https://baltegis.baltimorecity.gov/mapping/rest/services
- **API:** https://baltegis.baltimorecity.gov/mapping/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Baltimore. Baltimore City Pol…

`government.usgis_baltegis_balti_services.list` · `GET /services` · passed 3/3 live tests, ~86 ms

List the map data services published by City of Baltimore. Baltimore City Police Department (BPD)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_baltegis_balti_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BPD Arrests (City of Baltimore. Baltimore City Police Department (BPD))

`government.usgis_baltegis_balti_top1.get` · `GET /services/GeoSpatialized_Tables/Arrest/FeatureServer/0/query` · passed 3/3 live tests, ~696 ms

This dataset represents the arrests made by the Baltimore Police Department. Data are updated weekly. Note: the "Info Updated" field reflects the current refresh date of the data.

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
  "action": "government.usgis_baltegis_balti_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning (City of Baltimore. Baltimore City Police Department (BPD))

`government.usgis_baltegis_balti_top2.get` · `GET /services/CityView/Zoning_New/FeatureServer/0/query` · passed 3/3 live tests, ~620 ms

This dataset represents the zoning districts as defined by the City's Department of Planning.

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
  "action": "government.usgis_baltegis_balti_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Street Centerline (NG911) (City of Baltimore. Baltimore City Police Departmen…

`government.usgis_baltegis_balti_top3.get` · `GET /services/Address_Points/Road_Centerline_NG911/FeatureServer/0/query` · passed 3/3 live tests, ~725 ms

A spatial data layer containing line geometry features for representing the center line of roadways in Baltimore City, in the Next Generation 9-1-1 (NG911) schema/data standard. Note: the "Info Updated" field reflects the current refresh date of the data.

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
  "action": "government.usgis_baltegis_balti_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://baltegis.baltimorecity.gov.

