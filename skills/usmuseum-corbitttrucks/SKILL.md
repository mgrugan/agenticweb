# Corbitt Preservation Association

The official website of Corbitt Preservation Association: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.corbitttrucks.com
- **API:** https://www.corbitttrucks.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Corbitt Preservation Association

`places.usmuseum_corbitttruc_news.search` · `GET /posts` · passed 3/3 live tests, ~1890 ms

Latest news, announcements and notices published on the official website of Corbitt Preservation Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_corbitttruc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Corbitt Preservation Association

`places.usmuseum_corbitttruc_pages.search` · `GET /pages` · passed 3/3 live tests, ~6379 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Corbitt Preservation Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_corbitttruc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Corbitt Preservation Association

`places.usmuseum_corbitttruc_search.search` · `GET /search` · passed 3/3 live tests, ~4462 ms

Search all news and pages on the official website of Corbitt Preservation Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"trucks"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_corbitttruc_search.search",
  "inputs": {
    "search": "trucks",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.corbitttrucks.com.

