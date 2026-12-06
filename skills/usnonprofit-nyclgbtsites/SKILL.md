# NYC LGBT Historic Sites Project

The official website of NYC LGBT Historic Sites Project: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.nyclgbtsites.org
- **API:** https://www.nyclgbtsites.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from NYC LGBT Historic Sites Project

`social.usnonprofit_nyclgbts_news.search` · `GET /posts` · passed 3/3 live tests, ~1295 ms

Latest news, announcements and notices published on the official website of NYC LGBT Historic Sites Project, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nyclgbts_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of NYC LGBT Historic Sites Project

`social.usnonprofit_nyclgbts_pages.search` · `GET /pages` · passed 3/3 live tests, ~908 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of NYC LGBT Historic Sites Project.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nyclgbts_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of NYC LGBT Historic Sites Project

`social.usnonprofit_nyclgbts_search.search` · `GET /search` · passed 3/3 live tests, ~3042 ms

Search all news and pages on the official website of NYC LGBT Historic Sites Project and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"stonewall"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nyclgbts_search.search",
  "inputs": {
    "search": "stonewall",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.nyclgbtsites.org.

