# Steam Store

Research PC games on the Steam store: find a game, see its price, description, genres and review count, and check what is featured, new and top-selling today.

- **Category:** shopping
- **Website:** https://partner.steamgames.com/doc/store/application
- **API:** https://store.steampowered.com
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current specials, top sellers, new releases and coming-soon games

`shopping.steam_store_charts.list` · `GET /api/featuredcategories` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cc` | no | string |  |
| `l` | no | string |  |

Example:

```json
{
  "action": "shopping.steam_store_charts.list",
  "inputs": {}
}
```

### Full store details for one game: price, description, genres, publisher, relea…

`shopping.steam_store_games.list` · `GET /api/appdetails` · passed 3/3 live tests, ~169 ms

Full store details for one game: price, description, genres, publisher, release date

| Input | Required | Type | Tested with |
|---|---|---|---|
| `appids` | yes | integer | `570` |

Example:

```json
{
  "action": "shopping.steam_store_games.list",
  "inputs": {
    "appids": 570
  }
}
```

### Find games by name with price

`shopping.steam_store_games.search` · `GET /api/storesearch/` · passed 3/3 live tests, ~165 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"portal"` |
| `cc` | yes | string | `"us"` |
| `l` | yes | string | `"en"` |

Example:

```json
{
  "action": "shopping.steam_store_games.search",
  "inputs": {
    "term": "portal",
    "cc": "us",
    "l": "en"
  }
}
```

## Site map

Crawled 3 page(s) on https://partner.steamgames.com.
Forms found: 4 (4 search).

