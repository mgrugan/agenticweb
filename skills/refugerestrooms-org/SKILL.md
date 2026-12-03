# Refuge Restrooms

REFUGE is a web application that seeks to provide safe restroom access for transgender, intersex, and gender nonconforming individuals.

- **Category:** data
- **Website:** https://refugerestrooms.org
- **API:** https://www.refugerestrooms.org/api
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get all restroom records ordered by date descending

`data.refugerestrooms_restrooms.list` · `GET /v1/restrooms` · passed 3/3 live tests, ~1857 ms

Get all restroom records ordered by date descending.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `per_page` | no | integer | `10` |
| `offset` | no | integer |  |
| `ada` | no | boolean |  |
| `unisex` | no | boolean |  |

Example:

```json
{
  "action": "data.refugerestrooms_restrooms.list",
  "inputs": {
    "per_page": 10
  }
}
```

### Perform full-text search of restroom records

`data.refugerestrooms_restrooms.search` · `GET /v1/restrooms/search` · passed 3/3 live tests, ~10403 ms

Perform full-text search of restroom records.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `per_page` | no | integer | `10` |
| `offset` | no | integer |  |
| `ada` | no | boolean |  |
| `unisex` | no | boolean |  |
| `query` | yes | string | `"music"` |

Example:

```json
{
  "action": "data.refugerestrooms_restrooms.search",
  "inputs": {
    "per_page": 10,
    "query": "music"
  }
}
```

### Search by location

`data.refugerestrooms_restrooms.get` · `GET /v1/restrooms/by_location` · passed 3/3 live tests, ~1700 ms

Search by location.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `per_page` | no | integer | `10` |
| `offset` | no | integer |  |
| `ada` | no | boolean |  |
| `unisex` | no | boolean |  |
| `lat` | yes | number | `51.5072` |
| `lng` | yes | number | `-0.1276` |

Example:

```json
{
  "action": "data.refugerestrooms_restrooms.get",
  "inputs": {
    "per_page": 10,
    "lat": 51.5072,
    "lng": -0.1276
  }
}
```

## Site map

Crawled 3 page(s) on https://refugerestrooms.org.
Forms found: 5 (3 search).

## Not used

- `/v1/restrooms/by_date`: needs inputs we can't fill without guessing (e.g. a record ID)

