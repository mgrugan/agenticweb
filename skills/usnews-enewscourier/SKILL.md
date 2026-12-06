# Athens News Courier

The official website of Athens News Courier: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://enewscourier.com
- **API:** https://enewscourier.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Athens News Courier

`media.usnews_enewscourier_news.search` · `GET /posts` · passed 3/3 live tests, ~526 ms

Latest news, announcements and notices published on the official website of Athens News Courier, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_enewscourier_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Athens News Courier

`media.usnews_enewscourier_pages.search` · `GET /pages` · passed 3/3 live tests, ~199 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Athens News Courier.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_enewscourier_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Athens News Courier

`media.usnews_enewscourier_search.search` · `GET /search` · passed 3/3 live tests, ~166 ms

Search all news and pages on the official website of Athens News Courier and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"happening"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_enewscourier_search.search",
  "inputs": {
    "search": "happening",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://enewscourier.com.

