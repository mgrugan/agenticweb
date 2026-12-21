# Orange County Property Appraiser's Office

Public records and map data published by Orange County Property Appraiser's Office in the United States: Parcels WL Lake Mann 2023, Parcels WL Lake Mann 2023 Owner Occupied.

- **Category:** government
- **Website:** https://services7.arcgis.com/LCYxjuHiZEmnYIq2/arcgis/rest/services
- **API:** https://services7.arcgis.com/LCYxjuHiZEmnYIq2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Orange County Property Appraiser's Of…

`government.usgis_orange_county_services.list` · `GET /services` · passed 3/3 live tests, ~162 ms

List the map data services published by Orange County Property Appraiser's Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_orange_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels WL Lake Mann 2023 (Orange County Property Appraiser's Office)

`government.usgis_orange_county_top1.get` · `GET /services/Parcels_WL_Lake_Mann_2023/FeatureServer/1/query` · passed 3/3 live tests, ~91 ms

Orange County parcel boundaries. Published as OCPA data products. 2023. Additional simplified zoning was added for symbology.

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
  "action": "government.usgis_orange_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels WL Lake Mann 2023 Owner Occupied (Orange County Property Appraiser's …

`government.usgis_orange_county_top2.get` · `GET /services/Parcels_WL_Lake_Mann_2023_Owner_Occupied/FeatureServer/9/query` · passed 3/3 live tests, ~53 ms

Owner Occupied Parcels: OC Property appraisers data. Derived from matching owner mailing address match to the parcel's physical address.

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
  "action": "government.usgis_orange_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Orange County Property Appraiser's …

`government.usgis_orange_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~8 ms

Get rows from any data layer published by Orange County Property Appraiser's Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_WL_Lake_Mann_2023"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_orange_county_rows.get",
  "inputs": {
    "service": "Parcels_WL_Lake_Mann_2023",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

