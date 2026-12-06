# New England First Amendment Coalition

The official website of New England First Amendment Coalition: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://nefac.org
- **API:** https://nefac.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from New England First Amendment Coalition

`social.usnonprofit_nefac_news.search` · `GET /posts` · passed 3/3 live tests, ~1538 ms

Latest news, announcements and notices published on the official website of New England First Amendment Coalition, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nefac_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of New England First Amendment Coalition

`social.usnonprofit_nefac_pages.search` · `GET /pages` · passed 3/3 live tests, ~1375 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of New England First Amendment Coalition.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nefac_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of New England First Amendment Coal…

`social.usnonprofit_nefac_search.search` · `GET /search` · passed 3/3 live tests, ~1119 ms

Search all news and pages on the official website of New England First Amendment Coalition and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"protesting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nefac_search.search",
  "inputs": {
    "search": "protesting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nefac.org.

