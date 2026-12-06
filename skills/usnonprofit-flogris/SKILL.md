# Florence Griswold Museum

The official website of Florence Griswold Museum: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://flogris.org
- **API:** https://flogris.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Florence Griswold Museum

`social.usnonprofit_flogris_news.search` · `GET /posts` · passed 3/3 live tests, ~2539 ms

Latest news, announcements and notices published on the official website of Florence Griswold Museum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_flogris_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Florence Griswold Museum

`social.usnonprofit_flogris_pages.search` · `GET /pages` · passed 3/3 live tests, ~2021 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Florence Griswold Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_flogris_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Florence Griswold Museum

`social.usnonprofit_flogris_search.search` · `GET /search` · passed 3/3 live tests, ~1855 ms

Search all news and pages on the official website of Florence Griswold Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"reflections"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_flogris_search.search",
  "inputs": {
    "search": "reflections",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://flogris.org.
Publishes llms.txt.

