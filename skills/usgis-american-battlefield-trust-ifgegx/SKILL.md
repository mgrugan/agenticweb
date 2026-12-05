# American Battlefield Trust

Public records and map data published by American Battlefield Trust in the United States: Volcanoes Around the World, Water Risk Index, Trails West.

- **Category:** government
- **Website:** https://services7.arcgis.com/iFGeGXTAJXnjq0YN/arcgis/rest/services
- **API:** https://services7.arcgis.com/iFGeGXTAJXnjq0YN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by American Battlefield Trust

`government.usgis_american_battl_services.list` · `GET /services` · passed 3/3 live tests, ~356 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_american_battl_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Water Risk Index (American Battlefield Trust)

`government.usgis_american_battl_top2.get` · `GET /services/Water_Risk_Index_with_Population/FeatureServer/1/query` · passed 3/3 live tests, ~100 ms

Not everyone on the planet has equal access to potable water. Use this 2023 map layer from the World Resources Institute to develop a better understanding of how much water is available to local populations globally.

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
  "action": "government.usgis_american_battl_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Trails West (American Battlefield Trust)

`government.usgis_american_battl_top3.get` · `GET /services/Trails_West/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

This U.S. National Park Service layer (2023) illustrates trails used for Westward emigration and trade in the 1800s.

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
  "action": "government.usgis_american_battl_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/Smithsonian_Global_Volcanism_Program_Holocene_Volcano_List_/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

