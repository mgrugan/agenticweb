# TimeAPI.io World Time

Current local time and timezone details for any timezone or map location - useful for scheduling posts and sends across regions.

- **Category:** tools
- **Website:** https://timeapi.io/swagger/index.html
- **API:** https://timeapi.io
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### All timezone names

`tools.timeapi_time.list` · `GET /api/timezone/availabletimezones` · passed 3/3 live tests, ~253 ms

Example:

```json
{
  "action": "tools.timeapi_time.list",
  "inputs": {}
}
```

### UTC offset and daylight-saving details of a timezone

`tools.timeapi_time.get` · `GET /api/timezone/zone` · passed 3/3 live tests, ~570 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `timeZone` | yes | string | `"Europe/Lisbon"` |

Example:

```json
{
  "action": "tools.timeapi_time.get",
  "inputs": {
    "timeZone": "Europe/Lisbon"
  }
}
```

### Timezone and local time at map coordinates

`tools.timeapi_time2.get` · `GET /api/timezone/coordinate` · passed 3/3 live tests, ~368 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `latitude` | yes | number | `38.72` |
| `longitude` | yes | number | `-9.14` |

Example:

```json
{
  "action": "tools.timeapi_time2.get",
  "inputs": {
    "latitude": 38.72,
    "longitude": -9.14
  }
}
```

## Site map

Crawled 0 page(s) on https://timeapi.io.

## Not used

- `/api/time/current/zone`: failed live test: HTTP 502

