# Jack & Jill Children's Center

The official website of Jack & Jill Children's Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.jackandjillcenter.org
- **API:** https://www.jackandjillcenter.org/wp-json/wp/v2
- **robots.txt:** 18 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jack & Jill Children's Center

`social.usnonprofit_jackandj_news.search` · `GET /posts` · passed 3/3 live tests, ~2671 ms

Latest news, announcements and notices published on the official website of Jack & Jill Children's Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jackandj_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jack & Jill Children's Center

`social.usnonprofit_jackandj_pages.search` · `GET /pages` · passed 3/3 live tests, ~5392 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jack & Jill Children's Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jackandj_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jack & Jill Children's Center

`social.usnonprofit_jackandj_search.search` · `GET /search` · passed 3/3 live tests, ~2134 ms

Search all news and pages on the official website of Jack & Jill Children's Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"downtown"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jackandj_search.search",
  "inputs": {
    "search": "downtown",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.jackandjillcenter.org.
Publishes llms.txt.

