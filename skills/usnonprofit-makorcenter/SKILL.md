# Makor Center for Spiritual Judaism

The official website of Makor Center for Spiritual Judaism: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.makorcenter.org
- **API:** https://www.makorcenter.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Makor Center for Spiritual Judaism

`social.usnonprofit_makorcen_news.search` · `GET /posts` · passed 3/3 live tests, ~1519 ms

Latest news, announcements and notices published on the official website of Makor Center for Spiritual Judaism, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_makorcen_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Makor Center for Spiritual Judaism

`social.usnonprofit_makorcen_pages.search` · `GET /pages` · passed 3/3 live tests, ~3303 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Makor Center for Spiritual Judaism.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_makorcen_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Makor Center for Spiritual Judaism

`social.usnonprofit_makorcen_search.search` · `GET /search` · passed 3/3 live tests, ~1069 ms

Search all news and pages on the official website of Makor Center for Spiritual Judaism and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebration"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_makorcen_search.search",
  "inputs": {
    "search": "celebration",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.makorcenter.org.

