# Brillante Academy

The official website of Brillante Academy (Mission, TX): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://brillanteacademy.org
- **API:** https://brillanteacademy.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Brillante Academy

`education.usk12_brillanteacade_news.search` · `GET /posts` · passed 3/3 live tests, ~1827 ms

Latest news, announcements and notices published on the official website of Brillante Academy (Mission, TX), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_brillanteacade_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Brillante Academy

`education.usk12_brillanteacade_pages.search` · `GET /pages` · passed 3/3 live tests, ~4407 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Brillante Academy (Mission, TX).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_brillanteacade_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Brillante Academy

`education.usk12_brillanteacade_search.search` · `GET /search` · passed 3/3 live tests, ~812 ms

Search all news and pages on the official website of Brillante Academy (Mission, TX) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"brillante"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_brillanteacade_search.search",
  "inputs": {
    "search": "brillante",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://brillanteacademy.org.

