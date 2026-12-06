# National Association of Hispanic Real Estate Professionals

The official website of National Association of Hispanic Real Estate Professionals: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://nahrep.org
- **API:** https://nahrep.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Association of Hispanic Real Esta…

`social.usnonprofit_nahrep_news.search` · `GET /posts` · passed 3/3 live tests, ~1095 ms

Latest news, announcements and notices published on the official website of National Association of Hispanic Real Estate Professionals, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nahrep_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Association of Hispanic Real E…

`social.usnonprofit_nahrep_pages.search` · `GET /pages` · passed 3/3 live tests, ~1245 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Association of Hispanic Real Estate Professionals.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nahrep_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Association of Hispanic…

`social.usnonprofit_nahrep_search.search` · `GET /search` · passed 3/3 live tests, ~1024 ms

Search all news and pages on the official website of National Association of Hispanic Real Estate Professionals and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"starter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nahrep_search.search",
  "inputs": {
    "search": "starter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nahrep.org.

