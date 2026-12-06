# Yiddish Arts and Academics Association of North America

The official website of Yiddish Arts and Academics Association of North America: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.yiddishlandcalifornia.org
- **API:** https://www.yiddishlandcalifornia.org/wp-json/wp/v2
- **robots.txt:** 10 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Yiddish Arts and Academics Association of …

`social.usnonprofit_yiddishl_news.search` · `GET /posts` · passed 3/3 live tests, ~2333 ms

Latest news, announcements and notices published on the official website of Yiddish Arts and Academics Association of North America, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_yiddishl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Yiddish Arts and Academics Association …

`social.usnonprofit_yiddishl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1115 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Yiddish Arts and Academics Association of North America.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_yiddishl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Yiddish Arts and Academics Assoc…

`social.usnonprofit_yiddishl_search.search` · `GET /search` · passed 3/3 live tests, ~889 ms

Search all news and pages on the official website of Yiddish Arts and Academics Association of North America and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"satirical"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_yiddishl_search.search",
  "inputs": {
    "search": "satirical",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.yiddishlandcalifornia.org.

