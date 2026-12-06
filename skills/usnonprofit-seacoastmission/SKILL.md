# Maine Seacoast Mission

The official website of Maine Seacoast Mission: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://seacoastmission.org
- **API:** https://seacoastmission.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Maine Seacoast Mission

`social.usnonprofit_seacoast_news.search` · `GET /posts` · passed 3/3 live tests, ~2990 ms

Latest news, announcements and notices published on the official website of Maine Seacoast Mission, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_seacoast_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Maine Seacoast Mission

`social.usnonprofit_seacoast_pages.search` · `GET /pages` · passed 3/3 live tests, ~2352 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Maine Seacoast Mission.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_seacoast_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Maine Seacoast Mission

`social.usnonprofit_seacoast_search.search` · `GET /search` · passed 3/3 live tests, ~2267 ms

Search all news and pages on the official website of Maine Seacoast Mission and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"vaccine"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_seacoast_search.search",
  "inputs": {
    "search": "vaccine",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://seacoastmission.org.

