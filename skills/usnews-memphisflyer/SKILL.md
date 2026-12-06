# Memphis Flyer

The official website of Memphis Flyer: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.memphisflyer.com
- **API:** https://www.memphisflyer.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Memphis Flyer

`media.usnews_memphisflyer_news.search` · `GET /posts` · passed 3/3 live tests, ~250 ms

Latest news, announcements and notices published on the official website of Memphis Flyer, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_memphisflyer_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Memphis Flyer

`media.usnews_memphisflyer_pages.search` · `GET /pages` · passed 3/3 live tests, ~219 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Memphis Flyer.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_memphisflyer_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Memphis Flyer

`media.usnews_memphisflyer_search.search` · `GET /search` · passed 3/3 live tests, ~3191 ms

Search all news and pages on the official website of Memphis Flyer and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"comptroller"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_memphisflyer_search.search",
  "inputs": {
    "search": "comptroller",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.memphisflyer.com.

