# Council on Library and Information Resources

The official website of Council on Library and Information Resources: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.clir.org
- **API:** https://www.clir.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Council on Library and Information Resources

`social.usnonprofit_clir_news.search` · `GET /posts` · passed 3/3 live tests, ~593 ms

Latest news, announcements and notices published on the official website of Council on Library and Information Resources, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_clir_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Council on Library and Information Reso…

`social.usnonprofit_clir_pages.search` · `GET /pages` · passed 3/3 live tests, ~1301 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Council on Library and Information Resources.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_clir_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Council on Library and Informati…

`social.usnonprofit_clir_search.search` · `GET /search` · passed 3/3 live tests, ~1036 ms

Search all news and pages on the official website of Council on Library and Information Resources and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"organizational"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_clir_search.search",
  "inputs": {
    "search": "organizational",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.clir.org.

