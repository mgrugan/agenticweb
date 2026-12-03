# NeoWs - (Near Earth Object Web Service)

A web service for near earth objects. All the data is from the NASA JPL Asteroid team. NeoWs is proud to power AsteroidTracker on iOS and Android as well as related apps. Follow us on Twitter

- **Category:** data
- **Website:** https://neowsapp.com
- **API:** https://www.neowsapp.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Near Earth Objects by date

`data.neowsapp_feed.get` · `GET /rest/v1/feed` · passed 3/3 live tests, ~104 ms

Get a list of Near Earth Objects within a date range, The max range in one query is 7 days

| Input | Required | Type | Tested with |
|---|---|---|---|
| `start_date` | no | string |  |
| `end_date` | no | string |  |
| `detailed` | no | boolean |  |

Example:

```json
{
  "action": "data.neowsapp_feed.get",
  "inputs": {}
}
```

### Find Near Earth Objects for today

`data.neowsapp_feed2.get` · `GET /rest/v1/feed/today` · passed 3/3 live tests, ~41 ms

Get a list of Near Earth Objects for today

| Input | Required | Type | Tested with |
|---|---|---|---|
| `detailed` | no | boolean |  |

Example:

```json
{
  "action": "data.neowsapp_feed2.get",
  "inputs": {}
}
```

### Browse the Near Earth Objects service

`data.neowsapp_neo.get` · `GET /rest/v1/neo/browse` · passed 3/3 live tests, ~203 ms

Retieve a paginated list of Near Earth Objects

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `size` | no | integer |  |

Example:

```json
{
  "action": "data.neowsapp_neo.get",
  "inputs": {}
}
```

### Retrieve Sentry (Impact Risk ) Near Earth Objects

`data.neowsapp_neosentry.get` · `GET /rest/v1/neo/sentry` · passed 3/3 live tests, ~99 ms

Retrieves Near Earth Objects listed in the NASA sentry data set

| Input | Required | Type | Tested with |
|---|---|---|---|
| `is_active` | no | boolean |  |
| `page` | no | integer |  |
| `size` | no | integer |  |

Example:

```json
{
  "action": "data.neowsapp_neosentry.get",
  "inputs": {}
}
```

### Get the Near Earth Object data set totals

`data.neowsapp_stats.list` · `GET /rest/v1/stats` · passed 3/3 live tests, ~711 ms

retrieveCurrentNeoStatistics

Example:

```json
{
  "action": "data.neowsapp_stats.list",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://neowsapp.com.

## Not used

- `/rest/v1/neo/sentry/{asteroid_id}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/rest/v1/neo/{asteroid_id}`: needs inputs we can't fill without guessing (e.g. a record ID)

