# Jewish Community Federation of San Francisco, the Peninsula, Marin and Sonoma Co

The official website of Jewish Community Federation of San Francisco, the Peninsula, Marin and Sonoma Co: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://jewishfed.org
- **API:** https://jewishfed.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jewish Community Federation of San Francis…

`social.usnonprofit_jewishfe_news.search` · `GET /posts` · passed 3/3 live tests, ~2140 ms

Latest news, announcements and notices published on the official website of Jewish Community Federation of San Francisco, the Peninsula, Marin and Sonoma Co, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jewishfe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jewish Community Federation of San Fran…

`social.usnonprofit_jewishfe_pages.search` · `GET /pages` · passed 3/3 live tests, ~1838 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jewish Community Federation of San Francisco, the Peninsula, Marin and Sonoma Co.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jewishfe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jewish Community Federation of S…

`social.usnonprofit_jewishfe_search.search` · `GET /search` · passed 3/3 live tests, ~3454 ms

Search all news and pages on the official website of Jewish Community Federation of San Francisco, the Peninsula, Marin and Sonoma Co and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"businesses"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jewishfe_search.search",
  "inputs": {
    "search": "businesses",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://jewishfed.org.
Publishes llms.txt.

