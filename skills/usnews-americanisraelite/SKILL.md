# The American Israelite

The official website of The American Israelite: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://americanisraelite.com
- **API:** https://americanisraelite.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The American Israelite

`media.usnews_americanisrae_news.search` · `GET /posts` · passed 3/3 live tests, ~641 ms

Latest news, announcements and notices published on the official website of The American Israelite, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_americanisrae_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The American Israelite

`media.usnews_americanisrae_pages.search` · `GET /pages` · passed 3/3 live tests, ~1029 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The American Israelite.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_americanisrae_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://americanisraelite.com.

## Not used

- `/search`: failed live test: timeout

