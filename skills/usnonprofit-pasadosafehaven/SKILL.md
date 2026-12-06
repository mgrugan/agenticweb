# Pasado's Safe Haven

The official website of Pasado's Safe Haven: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.pasadosafehaven.org
- **API:** https://www.pasadosafehaven.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pasado's Safe Haven

`social.usnonprofit_pasadosa_news.search` · `GET /posts` · passed 3/3 live tests, ~900 ms

Latest news, announcements and notices published on the official website of Pasado's Safe Haven, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pasadosa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pasado's Safe Haven

`social.usnonprofit_pasadosa_pages.search` · `GET /pages` · passed 3/3 live tests, ~1153 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pasado's Safe Haven.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pasadosa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pasado's Safe Haven

`social.usnonprofit_pasadosa_search.search` · `GET /search` · passed 3/3 live tests, ~808 ms

Search all news and pages on the official website of Pasado's Safe Haven and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"surgeries"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pasadosa_search.search",
  "inputs": {
    "search": "surgeries",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pasadosafehaven.org.

