# Michigan Crop Improvement Association

The official website of Michigan Crop Improvement Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.michcrop.com
- **API:** https://www.michcrop.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Michigan Crop Improvement Association

`social.usnonprofit_michcrop_news.search` · `GET /posts` · passed 3/3 live tests, ~1260 ms

Latest news, announcements and notices published on the official website of Michigan Crop Improvement Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_michcrop_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Michigan Crop Improvement Association

`social.usnonprofit_michcrop_pages.search` · `GET /pages` · passed 3/3 live tests, ~826 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Michigan Crop Improvement Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_michcrop_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Michigan Crop Improvement Associ…

`social.usnonprofit_michcrop_search.search` · `GET /search` · passed 3/3 live tests, ~1219 ms

Search all news and pages on the official website of Michigan Crop Improvement Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thanksgiving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_michcrop_search.search",
  "inputs": {
    "search": "thanksgiving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.michcrop.com.

