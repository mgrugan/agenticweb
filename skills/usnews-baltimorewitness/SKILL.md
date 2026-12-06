# Baltimore Witness

The official website of Baltimore Witness: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://baltimorewitness.org
- **API:** https://baltimorewitness.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Baltimore Witness

`media.usnews_baltimorewitn_news.search` · `GET /posts` · passed 3/3 live tests, ~1476 ms

Latest news, announcements and notices published on the official website of Baltimore Witness, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_baltimorewitn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Baltimore Witness

`media.usnews_baltimorewitn_pages.search` · `GET /pages` · passed 3/3 live tests, ~765 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Baltimore Witness.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_baltimorewitn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://baltimorewitness.org.

## Not used

- `/search`: failed live test: HTTP 403

