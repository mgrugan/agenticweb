# Mountain History

The official website of Mountain History: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://fomhnc.org
- **API:** https://fomhnc.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mountain History

`places.usmuseum_fomhnc_news.search` · `GET /posts` · passed 3/3 live tests, ~1491 ms

Latest news, announcements and notices published on the official website of Mountain History, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_fomhnc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mountain History

`places.usmuseum_fomhnc_search.search` · `GET /search` · passed 3/3 live tests, ~1236 ms

Search all news and pages on the official website of Mountain History and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"greenwashing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_fomhnc_search.search",
  "inputs": {
    "search": "greenwashing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fomhnc.org.

## Not used

- `/pages`: failed live test: empty list

