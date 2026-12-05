# City of Vallejo Planning

Public records and map data published by City of Vallejo Planning in the United States: City Boundaries, PDBeats Vallejo, Zoning Code.

- **Category:** government
- **Website:** https://services7.arcgis.com/MyTOuXKXZoizwPz9/arcgis/rest/services
- **API:** https://services7.arcgis.com/MyTOuXKXZoizwPz9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Vallejo Planning

`government.usgis_city_of_vallej_services.list` · `GET /services` · passed 3/3 live tests, ~194 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_vallej_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning Code (City of Vallejo Planning)

`government.usgis_city_of_vallej_top3.get` · `GET /services/Zoning_Draft/FeatureServer/1/query` · passed 3/3 live tests, ~100 ms

Zoning Districts in Vallejo. Also, look for the 'Specific Plans' Layer.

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
  "action": "government.usgis_city_of_vallej_top3.get",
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

- `/services/City_Limit/FeatureServer/0/query`: failed live test: site returned an error
- `/services/PDBeats_Vallejo/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

