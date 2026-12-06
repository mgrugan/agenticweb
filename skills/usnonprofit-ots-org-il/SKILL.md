# Ohr Torah Stone Colleges and Graduate Programs

The official website of Ohr Torah Stone Colleges and Graduate Programs: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ots.org.il
- **API:** https://ots.org.il/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ohr Torah Stone Colleges and Graduate Prog…

`social.usnonprofit_ots_il_news.search` · `GET /posts` · passed 3/3 live tests, ~2215 ms

Latest news, announcements and notices published on the official website of Ohr Torah Stone Colleges and Graduate Programs, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ots_il_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ohr Torah Stone Colleges and Graduate P…

`social.usnonprofit_ots_il_pages.search` · `GET /pages` · passed 3/3 live tests, ~1838 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ohr Torah Stone Colleges and Graduate Programs.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ots_il_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ohr Torah Stone Colleges and Gra…

`social.usnonprofit_ots_il_search.search` · `GET /search` · passed 3/3 live tests, ~1870 ms

Search all news and pages on the official website of Ohr Torah Stone Colleges and Graduate Programs and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"lemberger"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ots_il_search.search",
  "inputs": {
    "search": "lemberger",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ots.org.il.

