# Humanities Council of South Carolina

The official website of Humanities Council of South Carolina: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.schumanities.org
- **API:** https://www.schumanities.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Humanities Council of South Carolina

`social.usnonprofit_schumani_news.search` · `GET /posts` · passed 3/3 live tests, ~959 ms

Latest news, announcements and notices published on the official website of Humanities Council of South Carolina, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_schumani_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Humanities Council of South Carolina

`social.usnonprofit_schumani_pages.search` · `GET /pages` · passed 3/3 live tests, ~858 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Humanities Council of South Carolina.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_schumani_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Humanities Council of South Caro…

`social.usnonprofit_schumani_search.search` · `GET /search` · passed 3/3 live tests, ~1054 ms

Search all news and pages on the official website of Humanities Council of South Carolina and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"literary"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_schumani_search.search",
  "inputs": {
    "search": "literary",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.schumanities.org.
Publishes llms.txt.

