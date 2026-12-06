# Logan County Land Trust

The official website of Logan County Land Trust: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://logancountylandtrust.org
- **API:** https://logancountylandtrust.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Logan County Land Trust

`social.usnonprofit_logancou_news.search` · `GET /posts` · passed 3/3 live tests, ~1397 ms

Latest news, announcements and notices published on the official website of Logan County Land Trust, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_logancou_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Logan County Land Trust

`social.usnonprofit_logancou_pages.search` · `GET /pages` · passed 3/3 live tests, ~1887 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Logan County Land Trust.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_logancou_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Logan County Land Trust

`social.usnonprofit_logancou_search.search` · `GET /search` · passed 3/3 live tests, ~603 ms

Search all news and pages on the official website of Logan County Land Trust and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thanksgiving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_logancou_search.search",
  "inputs": {
    "search": "thanksgiving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://logancountylandtrust.org.

