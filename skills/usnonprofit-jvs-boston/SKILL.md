# Jewish Vocational Service of Boston

The official website of Jewish Vocational Service of Boston: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.jvs-boston.org
- **API:** https://www.jvs-boston.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jewish Vocational Service of Boston

`social.usnonprofit_jvs_bost_news.search` · `GET /posts` · passed 3/3 live tests, ~1144 ms

Latest news, announcements and notices published on the official website of Jewish Vocational Service of Boston, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jvs_bost_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jewish Vocational Service of Boston

`social.usnonprofit_jvs_bost_pages.search` · `GET /pages` · passed 3/3 live tests, ~1112 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jewish Vocational Service of Boston.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jvs_bost_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jewish Vocational Service of Boston

`social.usnonprofit_jvs_bost_search.search` · `GET /search` · passed 3/3 live tests, ~1223 ms

Search all news and pages on the official website of Jewish Vocational Service of Boston and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"massachusetts"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jvs_bost_search.search",
  "inputs": {
    "search": "massachusetts",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.jvs-boston.org.

