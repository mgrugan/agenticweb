# Clarke Co Historical Museum

The official website of Clarke Co Historical Museum (Grove Hill, AL): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://clarkecountyal.com
- **API:** https://clarkecountyal.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Clarke Co Historical Museum

`places.usmuseum_clarkecount_news.search` · `GET /posts` · passed 3/3 live tests, ~2968 ms

Latest news, announcements and notices published on the official website of Clarke Co Historical Museum (Grove Hill, AL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_clarkecount_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Clarke Co Historical Museum

`places.usmuseum_clarkecount_pages.search` · `GET /pages` · passed 3/3 live tests, ~3259 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Clarke Co Historical Museum (Grove Hill, AL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_clarkecount_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Clarke Co Historical Museum

`places.usmuseum_clarkecount_search.search` · `GET /search` · passed 3/3 live tests, ~4952 ms

Search all news and pages on the official website of Clarke Co Historical Museum (Grove Hill, AL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_clarkecount_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://clarkecountyal.com.

