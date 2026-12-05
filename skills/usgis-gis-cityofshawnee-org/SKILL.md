# gis.cityofshawnee.org

Public records and map data published by gis.cityofshawnee.org in the United States: Zoning PL, BusinessCenters PL, City Limits PL.

- **Category:** government
- **Website:** https://gis.cityofshawnee.org/server/rest/services
- **API:** https://gis.cityofshawnee.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.cityofshawnee.org

`government.usgis_gis_cityofshaw_services.list` · `GET /services` · passed 3/3 live tests, ~625 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_cityofshaw_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning PL (gis.cityofshawnee.org)

`government.usgis_gis_cityofshaw_top1.get` · `GET /services/New_CommDev/Zoning_PL/FeatureServer/0/query` · passed 3/3 live tests, ~225 ms

Zoning layer of the Official Zoning District Map. Incorporated into the Zoning Regulations by Adoption of an Ordinance adopted by the City of Shawnee on the 25th day of October, 2010 and subsequently amended by separate rezoning ordinances.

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
  "action": "government.usgis_gis_cityofshaw_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BusinessCenters PL (gis.cityofshawnee.org)

`government.usgis_gis_cityofshaw_top2.get` · `GET /services/New_CommDev/BusinessCenters_PL/FeatureServer/0/query` · passed 3/3 live tests, ~742 ms

Business/Commercial areas in Shawnee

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
  "action": "government.usgis_gis_cityofshaw_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limits PL (gis.cityofshawnee.org)

`government.usgis_gis_cityofshaw_top3.get` · `GET /services/New_General/City_Limits_PL/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

The city limits in a polygon feature class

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
  "action": "government.usgis_gis_cityofshaw_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.cityofshawnee.org.

