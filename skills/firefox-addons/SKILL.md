# Firefox Add-ons Store

Research browser extensions on the Firefox Add-ons store: search by keyword, sort by number of users, and see ratings and user counts for any extension.

- **Category:** shopping
- **Website:** https://mozilla.github.io/addons-server/topics/api/addons.html
- **API:** https://addons.mozilla.org
- **robots.txt:** 355 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search extensions, most-used first, with ratings and user counts

`shopping.firefox_addons_extensions.search` · `GET /api/v5/addons/search/` · passed 3/3 live tests, ~155 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"privacy"` |
| `sort` | no | string |  |
| `type` | no | string |  |
| `page_size` | no | integer | `5` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "shopping.firefox_addons_extensions.search",
  "inputs": {
    "q": "privacy",
    "page_size": 5
  }
}
```

### One extension: daily users, rating, reviews count, last update

`shopping.firefox_addons_extensions.get` · `GET /api/v5/addons/addon/{slug}/` · passed 3/3 live tests, ~120 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `slug` | yes | string | `"ublock-origin"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "shopping.firefox_addons_extensions.get",
  "inputs": {
    "slug": "ublock-origin"
  }
}
```

## Site map

Crawled 3 page(s) on https://mozilla.github.io.
Forms found: 3 (3 search).

