# Community Link

The official website of Community Link: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://communitylinkcr.org
- **API:** https://communitylinkcr.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Link

`social.usnonprofit_communit_news.search` · `GET /posts` · passed 3/3 live tests, ~726 ms

Latest news, announcements and notices published on the official website of Community Link, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_communit_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Link

`social.usnonprofit_communit_pages.search` · `GET /pages` · passed 3/3 live tests, ~294 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Link.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_communit_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://communitylinkcr.org.

## Not used

- `/search`: failed live test: HTTP 404

