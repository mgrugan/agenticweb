# American Society of Plumbing Engineers

The official website of American Society of Plumbing Engineers: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aspe.org
- **API:** https://www.aspe.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Society of Plumbing Engineers

`social.usnonprofit_aspe_news.search` · `GET /posts` · passed 3/3 live tests, ~2947 ms

Latest news, announcements and notices published on the official website of American Society of Plumbing Engineers, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aspe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Society of Plumbing Engineers

`social.usnonprofit_aspe_pages.search` · `GET /pages` · passed 3/3 live tests, ~6122 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Society of Plumbing Engineers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aspe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Society of Plumbing Eng…

`social.usnonprofit_aspe_search.search` · `GET /search` · passed 3/3 live tests, ~3535 ms

Search all news and pages on the official website of American Society of Plumbing Engineers and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"participation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aspe_search.search",
  "inputs": {
    "search": "participation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aspe.org.

