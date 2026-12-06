# Big Brothers Big Sisters of Central Arizona

The official website of Big Brothers Big Sisters of Central Arizona: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://bbbsaz.org
- **API:** https://bbbsaz.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Big Brothers Big Sisters of Central Arizona

`social.usnonprofit_bbbsaz_news.search` · `GET /posts` · passed 3/3 live tests, ~812 ms

Latest news, announcements and notices published on the official website of Big Brothers Big Sisters of Central Arizona, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bbbsaz_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Big Brothers Big Sisters of Central Ari…

`social.usnonprofit_bbbsaz_pages.search` · `GET /pages` · passed 3/3 live tests, ~1047 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Big Brothers Big Sisters of Central Arizona.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bbbsaz_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Big Brothers Big Sisters of Cent…

`social.usnonprofit_bbbsaz_search.search` · `GET /search` · passed 3/3 live tests, ~1044 ms

Search all news and pages on the official website of Big Brothers Big Sisters of Central Arizona and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"relationship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bbbsaz_search.search",
  "inputs": {
    "search": "relationship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bbbsaz.org.

