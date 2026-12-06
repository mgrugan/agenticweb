# Life In Abundance International

The official website of Life In Abundance International: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://lifeinabundance.org
- **API:** https://lifeinabundance.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Life In Abundance International

`social.usnonprofit_lifeinab_news.search` · `GET /posts` · passed 3/3 live tests, ~1737 ms

Latest news, announcements and notices published on the official website of Life In Abundance International, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lifeinab_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Life In Abundance International

`social.usnonprofit_lifeinab_pages.search` · `GET /pages` · passed 3/3 live tests, ~1801 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Life In Abundance International.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lifeinab_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Life In Abundance International

`social.usnonprofit_lifeinab_search.search` · `GET /search` · passed 3/3 live tests, ~1131 ms

Search all news and pages on the official website of Life In Abundance International and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"impact"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lifeinab_search.search",
  "inputs": {
    "search": "impact",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://lifeinabundance.org.

