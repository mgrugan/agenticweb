# TVmaze

TV listings and shows: what's on today in your country, and details for any series.

- **Category:** entertainment
- **Website:** https://www.tvmaze.com/api
- **API:** https://api.tvmaze.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### What's on TV today in a country

`entertainment.tvmaze_schedule.get` · `GET /schedule` · passed 3/3 live tests, ~266 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | no | string |  |

Example:

```json
{
  "action": "entertainment.tvmaze_schedule.get",
  "inputs": {}
}
```

### Find a TV show

`entertainment.tvmaze_shows.search` · `GET /search/shows` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"severance"` |

Example:

```json
{
  "action": "entertainment.tvmaze_shows.search",
  "inputs": {
    "q": "severance"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.tvmaze.com.
Forms found: 2 (2 search).

