# State Employees Cu Of Maryland, Inc Credit Union

The official website of State Employees Cu Of Maryland, Inc Credit Union (Linthicum, MD): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.secumd.org
- **API:** https://www.secumd.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from State Employees Cu Of Maryland, Inc Credit…

`finance.uscu_secumd_news.search` · `GET /posts` · passed 3/3 live tests, ~743 ms

Latest news, announcements and notices published on the official website of State Employees Cu Of Maryland, Inc Credit Union (Linthicum, MD), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_secumd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of State Employees Cu Of Maryland, Inc Cre…

`finance.uscu_secumd_pages.search` · `GET /pages` · passed 3/3 live tests, ~1828 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of State Employees Cu Of Maryland, Inc Credit Union (Linthicum, MD).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_secumd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of State Employees Cu Of Maryland, …

`finance.uscu_secumd_search.search` · `GET /search` · passed 3/3 live tests, ~1095 ms

Search all news and pages on the official website of State Employees Cu Of Maryland, Inc Credit Union (Linthicum, MD) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"financial"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_secumd_search.search",
  "inputs": {
    "search": "financial",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.secumd.org.

