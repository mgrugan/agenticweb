# Franklin Historical Society

The official website of Franklin Historical Society (Franklin, WI): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.franklinhistory.net
- **API:** https://www.franklinhistory.net/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Franklin Historical Society

`places.usmuseum_franklinhis_news.search` · `GET /posts` · passed 3/3 live tests, ~1571 ms

Latest news, announcements and notices published on the official website of Franklin Historical Society (Franklin, WI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_franklinhis_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Franklin Historical Society

`places.usmuseum_franklinhis_search.search` · `GET /search` · passed 3/3 live tests, ~1753 ms

Search all news and pages on the official website of Franklin Historical Society (Franklin, WI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"museum"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_franklinhis_search.search",
  "inputs": {
    "search": "museum",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.franklinhistory.net.

## Not used

- `/pages`: failed live test: timeout

