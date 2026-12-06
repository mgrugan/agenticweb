# Urshan Graduate School of Theology

The official website of Urshan Graduate School of Theology: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ugst.edu
- **API:** https://ugst.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Urshan Graduate School of Theology

`social.usnonprofit_ugst_news.search` · `GET /posts` · passed 3/3 live tests, ~1058 ms

Latest news, announcements and notices published on the official website of Urshan Graduate School of Theology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ugst_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Urshan Graduate School of Theology

`social.usnonprofit_ugst_search.search` · `GET /search` · passed 3/3 live tests, ~1135 ms

Search all news and pages on the official website of Urshan Graduate School of Theology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ceremony"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ugst_search.search",
  "inputs": {
    "search": "ceremony",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ugst.edu.

## Not used

- `/pages`: failed live test: empty list

