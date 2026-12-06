# Bible Education & Missionary Service

The official website of Bible Education & Missionary Service: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://beamsbibles.com
- **API:** https://beamsbibles.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bible Education & Missionary Service

`social.usnonprofit_beamsbib_news.search` · `GET /posts` · passed 3/3 live tests, ~1423 ms

Latest news, announcements and notices published on the official website of Bible Education & Missionary Service, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_beamsbib_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bible Education & Missionary Service

`social.usnonprofit_beamsbib_pages.search` · `GET /pages` · passed 3/3 live tests, ~1757 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bible Education & Missionary Service.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_beamsbib_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bible Education & Missionary Ser…

`social.usnonprofit_beamsbib_search.search` · `GET /search` · passed 3/3 live tests, ~1090 ms

Search all news and pages on the official website of Bible Education & Missionary Service and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"lockard"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_beamsbib_search.search",
  "inputs": {
    "search": "lockard",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://beamsbibles.com.
Publishes llms.txt.

