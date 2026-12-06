# Vineyard Gazette

The official website of Vineyard Gazette: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://vineyardgazette.com
- **API:** https://vineyardgazette.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Vineyard Gazette

`media.usnews_vineyardgazet_news.search` · `GET /posts` · passed 3/3 live tests, ~191 ms

Latest news, announcements and notices published on the official website of Vineyard Gazette, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_vineyardgazet_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Vineyard Gazette

`media.usnews_vineyardgazet_pages.search` · `GET /pages` · passed 3/3 live tests, ~176 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Vineyard Gazette.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_vineyardgazet_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Vineyard Gazette

`media.usnews_vineyardgazet_search.search` · `GET /search` · passed 3/3 live tests, ~2810 ms

Search all news and pages on the official website of Vineyard Gazette and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"presence"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_vineyardgazet_search.search",
  "inputs": {
    "search": "presence",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://vineyardgazette.com.
Publishes llms.txt.

