# International Society for Clinical Densitometry

The official website of International Society for Clinical Densitometry: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://iscd.org
- **API:** https://iscd.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from International Society for Clinical Densito…

`social.usnonprofit_iscd_news.search` · `GET /posts` · passed 3/3 live tests, ~1052 ms

Latest news, announcements and notices published on the official website of International Society for Clinical Densitometry, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iscd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of International Society for Clinical Dens…

`social.usnonprofit_iscd_pages.search` · `GET /pages` · passed 3/3 live tests, ~3193 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of International Society for Clinical Densitometry.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iscd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of International Society for Clinic…

`social.usnonprofit_iscd_search.search` · `GET /search` · passed 3/3 live tests, ~2355 ms

Search all news and pages on the official website of International Society for Clinical Densitometry and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"amendments"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_iscd_search.search",
  "inputs": {
    "search": "amendments",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://iscd.org.
Publishes llms.txt.

