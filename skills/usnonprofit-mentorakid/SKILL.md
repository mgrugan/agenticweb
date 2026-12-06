# Big Brothers & Big Sisters of Middle Tennessee

The official website of Big Brothers & Big Sisters of Middle Tennessee: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://mentorakid.org
- **API:** https://mentorakid.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Big Brothers & Big Sisters of Middle Tenne…

`social.usnonprofit_mentorak_news.search` · `GET /posts` · passed 3/3 live tests, ~1682 ms

Latest news, announcements and notices published on the official website of Big Brothers & Big Sisters of Middle Tennessee, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mentorak_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Big Brothers & Big Sisters of Middle Te…

`social.usnonprofit_mentorak_pages.search` · `GET /pages` · passed 3/3 live tests, ~1130 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Big Brothers & Big Sisters of Middle Tennessee.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mentorak_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Big Brothers & Big Sisters of Mi…

`social.usnonprofit_mentorak_search.search` · `GET /search` · passed 3/3 live tests, ~900 ms

Search all news and pages on the official website of Big Brothers & Big Sisters of Middle Tennessee and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bbbsmt"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_mentorak_search.search",
  "inputs": {
    "search": "bbbsmt",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mentorakid.org.

