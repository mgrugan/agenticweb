# BUILD (Businesses United in Investing, Lending & Development)

The official website of BUILD (Businesses United in Investing, Lending & Development): latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.build.org
- **API:** https://www.build.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from BUILD (Businesses United in Investing, Len…

`social.usnonprofit_build_news.search` · `GET /posts` · passed 3/3 live tests, ~1976 ms

Latest news, announcements and notices published on the official website of BUILD (Businesses United in Investing, Lending & Development), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_build_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of BUILD (Businesses United in Investing, …

`social.usnonprofit_build_pages.search` · `GET /pages` · passed 3/3 live tests, ~2287 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of BUILD (Businesses United in Investing, Lending & Development).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_build_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of BUILD (Businesses United in Inve…

`social.usnonprofit_build_search.search` · `GET /search` · passed 3/3 live tests, ~2150 ms

Search all news and pages on the official website of BUILD (Businesses United in Investing, Lending & Development) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"owning"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_build_search.search",
  "inputs": {
    "search": "owning",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.build.org.
Publishes llms.txt.

