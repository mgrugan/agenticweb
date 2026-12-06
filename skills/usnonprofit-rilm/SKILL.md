# Répertoire International de Littérature Musicale

The official website of Répertoire International de Littérature Musicale: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.rilm.org
- **API:** https://www.rilm.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Répertoire International de Littérature Mu…

`social.usnonprofit_rilm_news.search` · `GET /posts` · passed 3/3 live tests, ~875 ms

Latest news, announcements and notices published on the official website of Répertoire International de Littérature Musicale, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rilm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Répertoire International de Littérature…

`social.usnonprofit_rilm_pages.search` · `GET /pages` · passed 3/3 live tests, ~819 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Répertoire International de Littérature Musicale.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rilm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Répertoire International de Litt…

`social.usnonprofit_rilm_search.search` · `GET /search` · passed 3/3 live tests, ~860 ms

Search all news and pages on the official website of Répertoire International de Littérature Musicale and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ictmd"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_rilm_search.search",
  "inputs": {
    "search": "ictmd",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.rilm.org.

