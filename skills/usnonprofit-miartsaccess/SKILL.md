# Michigan Arts Access

The official website of Michigan Arts Access: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://miartsaccess.org
- **API:** https://miartsaccess.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Michigan Arts Access

`social.usnonprofit_miartsac_news.search` · `GET /posts` · passed 3/3 live tests, ~1736 ms

Latest news, announcements and notices published on the official website of Michigan Arts Access, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_miartsac_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Michigan Arts Access

`social.usnonprofit_miartsac_pages.search` · `GET /pages` · passed 3/3 live tests, ~2286 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Michigan Arts Access.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_miartsac_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Michigan Arts Access

`social.usnonprofit_miartsac_search.search` · `GET /search` · passed 3/3 live tests, ~1500 ms

Search all news and pages on the official website of Michigan Arts Access and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"teaching"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_miartsac_search.search",
  "inputs": {
    "search": "teaching",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://miartsaccess.org.

