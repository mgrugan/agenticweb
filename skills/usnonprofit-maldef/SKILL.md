# Mexican American Legal Defense and Educational Fund

The official website of Mexican American Legal Defense and Educational Fund: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.maldef.org
- **API:** https://www.maldef.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mexican American Legal Defense and Educati…

`social.usnonprofit_maldef_news.search` · `GET /posts` · passed 3/3 live tests, ~2059 ms

Latest news, announcements and notices published on the official website of Mexican American Legal Defense and Educational Fund, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_maldef_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mexican American Legal Defense and Educ…

`social.usnonprofit_maldef_pages.search` · `GET /pages` · passed 3/3 live tests, ~2956 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mexican American Legal Defense and Educational Fund.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_maldef_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mexican American Legal Defense a…

`social.usnonprofit_maldef_search.search` · `GET /search` · passed 3/3 live tests, ~1477 ms

Search all news and pages on the official website of Mexican American Legal Defense and Educational Fund and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"advancing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_maldef_search.search",
  "inputs": {
    "search": "advancing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.maldef.org.

