# The Daily Tar Heel

The official website of The Daily Tar Heel: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.dailytarheel.com
- **API:** https://www.dailytarheel.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Daily Tar Heel

`media.usnews_dailytarheel_news.search` · `GET /posts` · passed 3/3 live tests, ~324 ms

Latest news, announcements and notices published on the official website of The Daily Tar Heel, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_dailytarheel_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Daily Tar Heel

`media.usnews_dailytarheel_pages.search` · `GET /pages` · passed 3/3 live tests, ~260 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Daily Tar Heel.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_dailytarheel_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dailytarheel.com.

## Not used

- `/search`: failed live test: HTTP 403

