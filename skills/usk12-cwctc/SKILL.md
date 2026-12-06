# Central Westmoreland Career and Technology Center

The official website of Central Westmoreland Career and Technology Center (New Stanton, PA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.cwctc.org
- **API:** https://www.cwctc.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Central Westmoreland Career and Technology…

`education.usk12_cwctc_news.search` · `GET /posts` · passed 3/3 live tests, ~6863 ms

Latest news, announcements and notices published on the official website of Central Westmoreland Career and Technology Center (New Stanton, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cwctc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Central Westmoreland Career and Technol…

`education.usk12_cwctc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1925 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Central Westmoreland Career and Technology Center (New Stanton, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cwctc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Central Westmoreland Career and …

`education.usk12_cwctc_search.search` · `GET /search` · passed 3/3 live tests, ~4504 ms

Search all news and pages on the official website of Central Westmoreland Career and Technology Center (New Stanton, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_cwctc_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cwctc.org.

