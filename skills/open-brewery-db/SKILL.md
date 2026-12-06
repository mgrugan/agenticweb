# Open Brewery DB

Find breweries, brewpubs and taprooms by city or name, with address, phone, website and map coordinates.

- **Category:** food
- **Website:** https://www.openbrewerydb.org/documentation
- **API:** https://api.openbrewerydb.org
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search breweries by name

`food.open_brewery_db_breweries.search` · `GET /v1/breweries/search` · passed 3/3 live tests, ~145 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"dog"` |
| `per_page` | no | integer | `5` |

Example:

```json
{
  "action": "food.open_brewery_db_breweries.search",
  "inputs": {
    "query": "dog",
    "per_page": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://www.openbrewerydb.org.
Publishes llms.txt.

## Not used

- `/v1/breweries`: failed live test: HTTP 403

