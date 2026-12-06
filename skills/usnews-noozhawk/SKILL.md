# Noozhawk

The official website of Noozhawk: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.noozhawk.com
- **API:** https://www.noozhawk.com/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Noozhawk

`media.usnews_noozhawk_news.search` · `GET /posts` · passed 3/3 live tests, ~165 ms

Latest news, announcements and notices published on the official website of Noozhawk, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_noozhawk_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Noozhawk

`media.usnews_noozhawk_pages.search` · `GET /pages` · passed 3/3 live tests, ~128 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Noozhawk.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_noozhawk_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.noozhawk.com.
Publishes llms.txt.

## Not used

- `/search`: failed live test: timeout

