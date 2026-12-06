# Town of The Plains, Virginia

The official website of Town of The Plains, Virginia (The Plains, VA): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.townoftheplainsvirginia.gov
- **API:** https://www.townoftheplainsvirginia.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Town of The Plains, Virginia

`government.usgov_townoftheplain_news.search` · `GET /posts` · passed 3/3 live tests, ~2692 ms

Latest news, announcements and notices published on the official website of Town of The Plains, Virginia (The Plains, VA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_townoftheplain_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Town of The Plains, Virginia

`government.usgov_townoftheplain_pages.search` · `GET /pages` · passed 3/3 live tests, ~3175 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Town of The Plains, Virginia (The Plains, VA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_townoftheplain_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Town of The Plains, Virginia

`government.usgov_townoftheplain_search.search` · `GET /search` · passed 3/3 live tests, ~2379 ms

Search all news and pages on the official website of Town of The Plains, Virginia (The Plains, VA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"example"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_townoftheplain_search.search",
  "inputs": {
    "search": "example",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.townoftheplainsvirginia.gov.

