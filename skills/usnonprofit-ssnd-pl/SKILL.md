# School Sisters of Notre Dame Polish Province

The official website of School Sisters of Notre Dame Polish Province: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ssnd.pl
- **API:** https://www.ssnd.pl/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from School Sisters of Notre Dame Polish Province

`social.usnonprofit_ssnd_pl_news.search` · `GET /posts` · passed 3/3 live tests, ~1354 ms

Latest news, announcements and notices published on the official website of School Sisters of Notre Dame Polish Province, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ssnd_pl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of School Sisters of Notre Dame Polish Pro…

`social.usnonprofit_ssnd_pl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1030 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of School Sisters of Notre Dame Polish Province.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ssnd_pl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of School Sisters of Notre Dame Pol…

`social.usnonprofit_ssnd_pl_search.search` · `GET /search` · passed 3/3 live tests, ~807 ms

Search all news and pages on the official website of School Sisters of Notre Dame Polish Province and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"norodno"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ssnd_pl_search.search",
  "inputs": {
    "search": "norodno",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ssnd.pl.

