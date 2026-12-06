# Bayview Historical Society

The official website of Bayview Historical Society: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://bayviewhistoricalsociety.org
- **API:** https://bayviewhistoricalsociety.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bayview Historical Society

`places.usmuseum_bayviewhist_news.search` · `GET /posts` · passed 3/3 live tests, ~2510 ms

Latest news, announcements and notices published on the official website of Bayview Historical Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bayviewhist_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bayview Historical Society

`places.usmuseum_bayviewhist_pages.search` · `GET /pages` · passed 3/3 live tests, ~3188 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bayview Historical Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bayviewhist_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bayview Historical Society

`places.usmuseum_bayviewhist_search.search` · `GET /search` · passed 3/3 live tests, ~8398 ms

Search all news and pages on the official website of Bayview Historical Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"president"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_bayviewhist_search.search",
  "inputs": {
    "search": "president",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bayviewhistoricalsociety.org.

