# SteamSpy Game Statistics

Estimated ownership, playtime, review scores and current player numbers for games on Steam, plus the most played games of the last two weeks.

- **Category:** data
- **Website:** https://steamspy.com/api.php
- **API:** https://steamspy.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### The 100 most played games on Steam in the last two weeks

`data.steamspy_game_stats_charts.get` · `GET /api.php` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `request` | yes | string | `"top100in2weeks"` |

Example:

```json
{
  "action": "data.steamspy_game_stats_charts.get",
  "inputs": {
    "request": "top100in2weeks"
  }
}
```

### Owners, playtime, reviews and price for one game

`data.steamspy_game_stats_games.get` · `GET /api.php` · passed 3/3 live tests, ~138 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `request` | yes | string | `"appdetails"` |
| `appid` | yes | integer | `570` |

Example:

```json
{
  "action": "data.steamspy_game_stats_games.get",
  "inputs": {
    "request": "appdetails",
    "appid": 570
  }
}
```

### Games carrying a tag such as Strategy or Puzzle, with their statistics

`data.steamspy_game_stats_games2.get` · `GET /api.php` · passed 3/3 live tests, ~163 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `request` | yes | string | `"tag"` |
| `tag` | yes | string | `"Strategy"` |

Example:

```json
{
  "action": "data.steamspy_game_stats_games2.get",
  "inputs": {
    "request": "tag",
    "tag": "Strategy"
  }
}
```

## Site map

Crawled 1 page(s) on https://steamspy.com.

