# Pejepscot Historical Society, Maine

The official website of Pejepscot Historical Society, Maine: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://pejepscothistorical.org
- **API:** https://pejepscothistorical.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pejepscot Historical Society, Maine

`social.usnonprofit_pejepsco_news.search` · `GET /posts` · passed 3/3 live tests, ~806 ms

Latest news, announcements and notices published on the official website of Pejepscot Historical Society, Maine, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pejepsco_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pejepscot Historical Society, Maine

`social.usnonprofit_pejepsco_pages.search` · `GET /pages` · passed 3/3 live tests, ~758 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pejepscot Historical Society, Maine.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pejepsco_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pejepscot Historical Society, Maine

`social.usnonprofit_pejepsco_search.search` · `GET /search` · passed 3/3 live tests, ~597 ms

Search all news and pages on the official website of Pejepscot Historical Society, Maine and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"preservation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pejepsco_search.search",
  "inputs": {
    "search": "preservation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pejepscothistorical.org.

