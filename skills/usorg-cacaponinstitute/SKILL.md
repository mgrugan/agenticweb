# Cacapon Institute

The official website of Cacapon Institute: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.cacaponinstitute.org
- **API:** https://www.cacaponinstitute.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cacapon Institute

`business.usorg_cacaponinstitu_news.search` · `GET /posts` · passed 3/3 live tests, ~991 ms

Latest news, announcements and notices published on the official website of Cacapon Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_cacaponinstitu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cacapon Institute

`business.usorg_cacaponinstitu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1617 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cacapon Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_cacaponinstitu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cacapon Institute

`business.usorg_cacaponinstitu_search.search` · `GET /search` · passed 3/3 live tests, ~1677 ms

Search all news and pages on the official website of Cacapon Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"foundation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_cacaponinstitu_search.search",
  "inputs": {
    "search": "foundation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cacaponinstitute.org.

