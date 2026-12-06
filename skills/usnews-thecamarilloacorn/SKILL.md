# Camarillo Acorn

The official website of Camarillo Acorn: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.thecamarilloacorn.com
- **API:** https://www.thecamarilloacorn.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Camarillo Acorn

`media.usnews_thecamarilloa_news.search` · `GET /posts` · passed 3/3 live tests, ~465 ms

Latest news, announcements and notices published on the official website of Camarillo Acorn, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thecamarilloa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Camarillo Acorn

`media.usnews_thecamarilloa_pages.search` · `GET /pages` · passed 3/3 live tests, ~1253 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Camarillo Acorn.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thecamarilloa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Camarillo Acorn

`media.usnews_thecamarilloa_search.search` · `GET /search` · passed 3/3 live tests, ~2440 ms

Search all news and pages on the official website of Camarillo Acorn and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"carjacking"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_thecamarilloa_search.search",
  "inputs": {
    "search": "carjacking",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.thecamarilloacorn.com.

