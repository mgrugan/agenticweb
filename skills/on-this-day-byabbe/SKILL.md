# On This Day (byabbe.se)

See what happened on any day of the year: historical events, famous births and deaths, each with links to read more.

- **Category:** education
- **Website:** https://byabbe.se/on-this-day/
- **API:** https://byabbe.se
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List historical events on a day of the year

`education.on_this_day_byabbe_history.get` · `GET /on-this-day/{month}/{day}/events.json` · passed 3/3 live tests, ~244 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `month` | yes | integer | `7` |
| `day` | yes | integer | `20` |

Example:

```json
{
  "action": "education.on_this_day_byabbe_history.get",
  "inputs": {
    "month": 7,
    "day": 20
  }
}
```

### List famous people born on a day of the year

`education.on_this_day_byabbe_history2.get` · `GET /on-this-day/{month}/{day}/births.json` · passed 3/3 live tests, ~324 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `month` | yes | integer | `7` |
| `day` | yes | integer | `20` |

Example:

```json
{
  "action": "education.on_this_day_byabbe_history2.get",
  "inputs": {
    "month": 7,
    "day": 20
  }
}
```

### List famous people who died on a day of the year

`education.on_this_day_byabbe_history3.get` · `GET /on-this-day/{month}/{day}/deaths.json` · passed 3/3 live tests, ~336 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `month` | yes | integer | `7` |
| `day` | yes | integer | `20` |

Example:

```json
{
  "action": "education.on_this_day_byabbe_history3.get",
  "inputs": {
    "month": 7,
    "day": 20
  }
}
```

## Site map

Crawled 1 page(s) on https://byabbe.se.

