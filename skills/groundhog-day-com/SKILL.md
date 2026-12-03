# Groundhog Day

This API returns all of North America’s prognosticating animals and their yearly weather predictions.

- **Category:** web
- **Website:** https://groundhog-day.com/api
- **API:** https://virtserver.swaggerhub.com/pcraig3/groundhog-day-api/1.2.1
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Root

`web.groundhog_day_info.get` · `GET /api/v1` · passed 3/3 live tests, ~723 ms

Returns a welcome message.

Example:

```json
{
  "action": "web.groundhog_day_info.get",
  "inputs": {}
}
```

### Get all groundhogs

`web.groundhog_day_groundhogs.list` · `GET /api/v1/groundhogs` · passed 3/3 live tests, ~403 ms

Returns all prognosticating animals with their known predictions.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | no | string |  |
| `isGroundhog` | no | string (1, 0, true, false) |  |

Example:

```json
{
  "action": "web.groundhog_day_groundhogs.list",
  "inputs": {}
}
```

### Get predictions for a given year

`web.groundhog_day_predictions.list` · `GET /api/v1/predictions` · passed 3/3 live tests, ~57 ms

Get all predictions for a given year.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | no | integer |  |

Example:

```json
{
  "action": "web.groundhog_day_predictions.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://groundhog-day.com.
Forms found: 1 (0 search).

## Not used

- `/api/v1/groundhogs/{slug}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/spec`: failed live test: not JSON

