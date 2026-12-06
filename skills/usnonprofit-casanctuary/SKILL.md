# Catskill Animal Sanctuary

The official website of Catskill Animal Sanctuary: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://casanctuary.org
- **API:** https://casanctuary.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Catskill Animal Sanctuary

`social.usnonprofit_casanctu_news.search` · `GET /posts` · passed 3/3 live tests, ~3934 ms

Latest news, announcements and notices published on the official website of Catskill Animal Sanctuary, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_casanctu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Catskill Animal Sanctuary

`social.usnonprofit_casanctu_pages.search` · `GET /pages` · passed 3/3 live tests, ~2863 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Catskill Animal Sanctuary.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_casanctu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Catskill Animal Sanctuary

`social.usnonprofit_casanctu_search.search` · `GET /search` · passed 3/3 live tests, ~2867 ms

Search all news and pages on the official website of Catskill Animal Sanctuary and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"transitions"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_casanctu_search.search",
  "inputs": {
    "search": "transitions",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://casanctuary.org.

