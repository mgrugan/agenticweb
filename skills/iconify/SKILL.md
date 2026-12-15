# Iconify Icon Search

Search over 200,000 open-source icons from 150+ icon sets (Material, Font Awesome, Tabler and more), and see each set's licence.

- **Category:** media
- **Website:** https://iconify.design/docs/api/
- **API:** https://api.iconify.design
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search icons by keyword

`media.iconify_icons.search` · `GET /search` · passed 3/3 live tests, ~14 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"arrow"` |
| `limit` | no | integer | `32` |

Example:

```json
{
  "action": "media.iconify_icons.search",
  "inputs": {
    "query": "arrow",
    "limit": 32
  }
}
```

### Name, author, licence and size of an icon set

`media.iconify_icons.list` · `GET /collections` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `prefix` | yes | string | `"mdi"` |

Example:

```json
{
  "action": "media.iconify_icons.list",
  "inputs": {
    "prefix": "mdi"
  }
}
```

### SVG drawing data for chosen icons from a set

`media.iconify_icons.get` · `GET /{prefix}.json` · passed 3/3 live tests, ~152 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `prefix` | yes | string | `"mdi"` |
| `icons` | yes | string | `"home,account"` |

Example:

```json
{
  "action": "media.iconify_icons.get",
  "inputs": {
    "prefix": "mdi",
    "icons": "home,account"
  }
}
```

## Site map

Crawled 3 page(s) on https://iconify.design.

