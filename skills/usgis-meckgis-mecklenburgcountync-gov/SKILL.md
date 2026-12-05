# Mecklenburg County Landuse and Environmental Services (LUESA)

Public records and map data published by Mecklenburg County Landuse and Environmental Services (LUESA) in the United States: Greenway Masterplan, Community Encroachment, County Commissioner Districts.

- **Category:** government
- **Website:** https://meckgis.mecklenburgcountync.gov/server/rest/services
- **API:** https://meckgis.mecklenburgcountync.gov/server/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mecklenburg County Landuse and Enviro…

`government.usgis_meckgis_meckle_services.list` · `GET /services` · passed 3/3 live tests, ~68 ms

List the map data services published by Mecklenburg County Landuse and Environmental Services (LUESA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_meckgis_meckle_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Greenway Masterplan (Mecklenburg County Landuse and Environmental Services (L…

`government.usgis_meckgis_meckle_top1.get` · `GET /services/GreenwayMasterPlanTrail/FeatureServer/0/query` · passed 3/3 live tests, ~767 ms

This dataset represents future greenway trail development potential in Mecklenburg County, NC. This data was created to assist governmental agencies and others in making resource management decisions through the use of a Geographic Information System (GIS).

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
  "action": "government.usgis_meckgis_meckle_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Community Encroachment (Mecklenburg County Landuse and Environmental Services…

`government.usgis_meckgis_meckle_top2.get` · `GET /services/CommunityFloodway/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

An area of the floodplain that must be kept clear of any obstruction (fill dirt, buildings, etc) as to not impede the flow of water. Development in this area is very restrictive, and usually requires a detailed engineering analysis (and local approval) prior to beginning development. The location an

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
  "action": "government.usgis_meckgis_meckle_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Commissioner Districts (Mecklenburg County Landuse and Environmental S…

`government.usgis_meckgis_meckle_top3.get` · `GET /services/MecklenburgCountyCommissionerDistricts/MapServer/0/query` · passed 3/3 live tests, ~737 ms

Board's major responsibilities include adopting the annual County budget, setting the County property tax rate, and assessing and establishing priorities on the many community needs, especially those related to health, education, welfare, mental health and the environment. The Board also makes appoi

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
  "action": "government.usgis_meckgis_meckle_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mecklenburg County Landuse and Envi…

`government.usgis_meckgis_meckle_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~531 ms

Get rows from any data layer published by Mecklenburg County Landuse and Environmental Services (LUESA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GreenwayMasterPlanTrail"` |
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
  "action": "government.usgis_meckgis_meckle_rows.get",
  "inputs": {
    "service": "GreenwayMasterPlanTrail",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://meckgis.mecklenburgcountync.gov.

