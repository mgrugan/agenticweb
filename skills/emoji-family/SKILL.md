# emoji.family

Search the full set of emoji by keyword or browse them by group, with shortcodes and tags - handy for social posts and subject lines.

- **Category:** media
- **Website:** https://www.emoji.family/api
- **API:** https://www.emoji.family
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find emoji by keyword

`media.emoji_family_emoji.search` · `GET /api/emojis` · passed 3/3 live tests, ~104 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"rocket"` |

Example:

```json
{
  "action": "media.emoji_family_emoji.search",
  "inputs": {
    "search": "rocket"
  }
}
```

### All emoji in a group

`media.emoji_family_emoji.list` · `GET /api/emojis` · passed 3/3 live tests, ~99 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `group` | yes | string | `"food-drink"` |

Example:

```json
{
  "action": "media.emoji_family_emoji.list",
  "inputs": {
    "group": "food-drink"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.emoji.family.

