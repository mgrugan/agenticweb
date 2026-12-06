# ACLU Foundation of Southern California

The official website of ACLU Foundation of Southern California: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aclusocal.org
- **API:** https://www.aclusocal.org/wp-json/wp/v2
- **robots.txt:** 14 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from ACLU Foundation of Southern California

`social.usnonprofit_aclusoca_news.search` · `GET /posts` · passed 3/3 live tests, ~2309 ms

Latest news, announcements and notices published on the official website of ACLU Foundation of Southern California, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aclusoca_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of ACLU Foundation of Southern California

`social.usnonprofit_aclusoca_pages.search` · `GET /pages` · passed 3/3 live tests, ~2393 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of ACLU Foundation of Southern California.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aclusoca_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of ACLU Foundation of Southern Cali…

`social.usnonprofit_aclusoca_search.search` · `GET /search` · passed 3/3 live tests, ~863 ms

Search all news and pages on the official website of ACLU Foundation of Southern California and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebrate"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aclusoca_search.search",
  "inputs": {
    "search": "celebrate",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aclusocal.org.

