# Color Name

An API that provides names for colors based on their hex value

- **Category:** developer
- **Website:** https://elastiq.ch/
- **API:** https://api.color.pizza/v1
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get all colors of the default color name list

`developer.color_pizza_lists.list` · `GET /lists/` · passed 3/3 live tests, ~31 ms

Example:

```json
{
  "action": "developer.color_pizza_lists.list",
  "inputs": {}
}
```

### Get all colors of the default color name list

`developer.color_pizza_names.list` · `GET /names/` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"music"` |
| `list` | no | string (default, bestOf, wikipedia, french, ridgway, …) |  |

Example:

```json
{
  "action": "developer.color_pizza_names.list",
  "inputs": {
    "name": "music"
  }
}
```

## Site map

Crawled 2 page(s) on https://elastiq.ch.

## Not used

- `/`: housekeeping endpoint (health/version), not useful to people
- `/swatch/`: needs inputs we can't fill without guessing (e.g. a record ID)

