# Partnership to End Addiction

The official website of Partnership to End Addiction: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.drugfree.org
- **API:** https://www.drugfree.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Partnership to End Addiction

`social.usnonprofit_drugfree_news.search` · `GET /posts` · passed 3/3 live tests, ~1143 ms

Latest news, announcements and notices published on the official website of Partnership to End Addiction, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_drugfree_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Partnership to End Addiction

`social.usnonprofit_drugfree_pages.search` · `GET /pages` · passed 3/3 live tests, ~1141 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Partnership to End Addiction.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_drugfree_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Partnership to End Addiction

`social.usnonprofit_drugfree_search.search` · `GET /search` · passed 3/3 live tests, ~1055 ms

Search all news and pages on the official website of Partnership to End Addiction and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"immigrants"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_drugfree_search.search",
  "inputs": {
    "search": "immigrants",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.drugfree.org.

