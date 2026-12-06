# Qué Pasa

The official website of Qué Pasa: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://quepasamedia.com
- **API:** https://quepasamedia.com/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Qué Pasa

`media.usnews_quepasamedia_news.search` · `GET /posts` · passed 3/3 live tests, ~906 ms

Latest news, announcements and notices published on the official website of Qué Pasa, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_quepasamedia_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Qué Pasa

`media.usnews_quepasamedia_pages.search` · `GET /pages` · passed 3/3 live tests, ~1234 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Qué Pasa.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_quepasamedia_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://quepasamedia.com.

## Not used

- `/search`: failed live test: timeout

