# Calvary Chapel Bible College

The official website of Calvary Chapel Bible College: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://calvarychapelbiblecollege.com
- **API:** https://calvarychapelbiblecollege.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Calvary Chapel Bible College

`education.usschool_calvarychap_news.search` · `GET /posts` · passed 3/3 live tests, ~2939 ms

Latest news, announcements and notices published on the official website of Calvary Chapel Bible College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_calvarychap_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Calvary Chapel Bible College

`education.usschool_calvarychap_pages.search` · `GET /pages` · passed 3/3 live tests, ~2307 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Calvary Chapel Bible College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_calvarychap_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Calvary Chapel Bible College

`education.usschool_calvarychap_search.search` · `GET /search` · passed 3/3 live tests, ~1769 ms

Search all news and pages on the official website of Calvary Chapel Bible College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"jaramillo"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_calvarychap_search.search",
  "inputs": {
    "search": "jaramillo",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://calvarychapelbiblecollege.com.

