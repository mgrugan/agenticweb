# Federal Employee Education and Assistance Fund

The official website of Federal Employee Education and Assistance Fund: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://feea.org
- **API:** https://feea.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Federal Employee Education and Assistance …

`social.usnonprofit_feea_news.search` · `GET /posts` · passed 3/3 live tests, ~755 ms

Latest news, announcements and notices published on the official website of Federal Employee Education and Assistance Fund, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_feea_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Federal Employee Education and Assistan…

`social.usnonprofit_feea_pages.search` · `GET /pages` · passed 3/3 live tests, ~889 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Federal Employee Education and Assistance Fund.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_feea_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Federal Employee Education and A…

`social.usnonprofit_feea_search.search` · `GET /search` · passed 3/3 live tests, ~1044 ms

Search all news and pages on the official website of Federal Employee Education and Assistance Fund and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"understanding"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_feea_search.search",
  "inputs": {
    "search": "understanding",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://feea.org.

