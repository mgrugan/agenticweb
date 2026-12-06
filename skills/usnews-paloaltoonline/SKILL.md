# Palo Alto Weekly

The official website of Palo Alto Weekly: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.paloaltoonline.com
- **API:** https://www.paloaltoonline.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Palo Alto Weekly

`media.usnews_paloaltoonlin_news.search` · `GET /posts` · passed 3/3 live tests, ~198 ms

Latest news, announcements and notices published on the official website of Palo Alto Weekly, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_paloaltoonlin_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Palo Alto Weekly

`media.usnews_paloaltoonlin_pages.search` · `GET /pages` · passed 3/3 live tests, ~176 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Palo Alto Weekly.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_paloaltoonlin_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.paloaltoonline.com.

## Not used

- `/search`: failed live test: timeout

