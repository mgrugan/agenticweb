# Vernon County

Public records and map data published by Vernon County in the United States: US Railroads 1870, Ag Street Landfill and Demographic Data WFL1, Driftless Area Boundaries.

- **Category:** government
- **Website:** https://services.arcgis.com/ULBqC49IEeIR01GF/arcgis/rest/services
- **API:** https://services.arcgis.com/ULBqC49IEeIR01GF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Vernon County

`government.usgis_vernon_county_services.list` · `GET /services` · passed 3/3 live tests, ~3515 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_vernon_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Ag Street Landfill and Demographic Data WFL1 (Vernon County)

`government.usgis_vernon_county_top2.get` · `GET /services/Ag_Street_Landfill_and_Demographic_Data_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Data meant to look at the demographics and education levels of New Orleans from 1960-1990. Includes locations of Hazardous waste sites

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
  "action": "government.usgis_vernon_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Driftless Area Boundaries (Vernon County)

`government.usgis_vernon_county_top3.get` · `GET /services/Driftless_Area_Boundaries/FeatureServer/1/query` · passed 3/3 live tests, ~168 ms

Boundaries of the eastern ("True" Driftless) and western ("Driftless-style") areas of MN, WI, IA, and IL. Based on Carson et al. 2023 (WGNHS). https://wgnhs.wisc.edu/catalog/publication/000997/resource/es057gis The Driftless Area of southwestern Wisconsin and northwestern Illinois got its name fr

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
  "action": "government.usgis_vernon_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/US_Railroads_1870/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

