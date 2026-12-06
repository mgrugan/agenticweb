# California Center for the Arts, Escondido

The official website of California Center for the Arts, Escondido: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://artcenter.org
- **API:** https://artcenter.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from California Center for the Arts, Escondido

`social.usnonprofit_artcente_news.search` · `GET /posts` · passed 3/3 live tests, ~1051 ms

Latest news, announcements and notices published on the official website of California Center for the Arts, Escondido, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_artcente_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of California Center for the Arts, Escondido

`social.usnonprofit_artcente_pages.search` · `GET /pages` · passed 3/3 live tests, ~903 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of California Center for the Arts, Escondido.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_artcente_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of California Center for the Arts, …

`social.usnonprofit_artcente_search.search` · `GET /search` · passed 3/3 live tests, ~2439 ms

Search all news and pages on the official website of California Center for the Arts, Escondido and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wonderland"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_artcente_search.search",
  "inputs": {
    "search": "wonderland",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://artcenter.org.

