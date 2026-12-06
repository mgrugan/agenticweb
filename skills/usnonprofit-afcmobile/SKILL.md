# AFC Mobile

The official website of AFC Mobile: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.afcmobile.net
- **API:** https://www.afcmobile.net/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from AFC Mobile

`social.usnonprofit_afcmobil_news.search` · `GET /posts` · passed 3/3 live tests, ~1133 ms

Latest news, announcements and notices published on the official website of AFC Mobile, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_afcmobil_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of AFC Mobile

`social.usnonprofit_afcmobil_pages.search` · `GET /pages` · passed 3/3 live tests, ~1051 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of AFC Mobile.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_afcmobil_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of AFC Mobile

`social.usnonprofit_afcmobil_search.search` · `GET /search` · passed 3/3 live tests, ~1054 ms

Search all news and pages on the official website of AFC Mobile and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mobile"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_afcmobil_search.search",
  "inputs": {
    "search": "mobile",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.afcmobile.net.

