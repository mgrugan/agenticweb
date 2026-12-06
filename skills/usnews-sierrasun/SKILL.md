# Sierra Sun

The official website of Sierra Sun: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.sierrasun.com
- **API:** https://www.sierrasun.com/wp-json/wp/v2
- **robots.txt:** 19 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sierra Sun

`media.usnews_sierrasun_news.search` · `GET /posts` · passed 3/3 live tests, ~1056 ms

Latest news, announcements and notices published on the official website of Sierra Sun, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_sierrasun_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sierra Sun

`media.usnews_sierrasun_pages.search` · `GET /pages` · passed 3/3 live tests, ~1319 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sierra Sun.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_sierrasun_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sierrasun.com.

## Not used

- `/search`: failed live test: empty list

