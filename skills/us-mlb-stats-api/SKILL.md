# MLB Stats

Get Major League Baseball teams and league standings for a season.

- **Category:** media
- **Website:** https://statsapi.mlb.com/
- **API:** https://statsapi.mlb.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### MLB teams

`media.us_mlb_stats_api_baseball.list` · `GET /api/v1/teams` · passed 3/3 live tests, ~416 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sportId` | yes | integer | `1` |

Example:

```json
{
  "action": "media.us_mlb_stats_api_baseball.list",
  "inputs": {
    "sportId": 1
  }
}
```

### League standings for a season

`media.us_mlb_stats_api_baseball2.list` · `GET /api/v1/standings` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `leagueId` | yes | integer | `103` |
| `season` | yes | integer | `2024` |

Example:

```json
{
  "action": "media.us_mlb_stats_api_baseball2.list",
  "inputs": {
    "leagueId": 103,
    "season": 2024
  }
}
```

## Site map

Crawled 1 page(s) on https://statsapi.mlb.com.

