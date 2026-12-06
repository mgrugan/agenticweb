# Palo Alto Partners in Education

The official website of Palo Alto Partners in Education: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://papie.org
- **API:** https://papie.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Palo Alto Partners in Education

`social.usnonprofit_papie_news.search` · `GET /posts` · passed 3/3 live tests, ~1207 ms

Latest news, announcements and notices published on the official website of Palo Alto Partners in Education, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_papie_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Palo Alto Partners in Education

`social.usnonprofit_papie_pages.search` · `GET /pages` · passed 3/3 live tests, ~253 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Palo Alto Partners in Education.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_papie_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Palo Alto Partners in Education

`social.usnonprofit_papie_search.search` · `GET /search` · passed 3/3 live tests, ~377 ms

Search all news and pages on the official website of Palo Alto Partners in Education and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"vibrant"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_papie_search.search",
  "inputs": {
    "search": "vibrant",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://papie.org.

