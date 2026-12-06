# New Mexico BioPark Society

The official website of New Mexico BioPark Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.bioparksociety.org
- **API:** https://www.bioparksociety.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 93s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from New Mexico BioPark Society

`social.usnonprofit_bioparks_news.search` · `GET /posts` · passed 3/3 live tests, ~766 ms

Latest news, announcements and notices published on the official website of New Mexico BioPark Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bioparks_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of New Mexico BioPark Society

`social.usnonprofit_bioparks_pages.search` · `GET /pages` · passed 3/3 live tests, ~2946 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of New Mexico BioPark Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bioparks_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of New Mexico BioPark Society

`social.usnonprofit_bioparks_search.search` · `GET /search` · passed 3/3 live tests, ~1490 ms

Search all news and pages on the official website of New Mexico BioPark Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"penguins"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bioparks_search.search",
  "inputs": {
    "search": "penguins",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bioparksociety.org.

