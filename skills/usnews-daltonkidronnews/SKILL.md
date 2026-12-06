# Dalton Gazette & Kidron News

The official website of Dalton Gazette & Kidron News: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.daltonkidronnews.com
- **API:** https://www.daltonkidronnews.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Dalton Gazette & Kidron News

`media.usnews_daltonkidronn_news.search` · `GET /posts` · passed 3/3 live tests, ~857 ms

Latest news, announcements and notices published on the official website of Dalton Gazette & Kidron News, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_daltonkidronn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Dalton Gazette & Kidron News

`media.usnews_daltonkidronn_pages.search` · `GET /pages` · passed 3/3 live tests, ~141 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Dalton Gazette & Kidron News.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_daltonkidronn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Dalton Gazette & Kidron News

`media.usnews_daltonkidronn_search.search` · `GET /search` · passed 3/3 live tests, ~632 ms

Search all news and pages on the official website of Dalton Gazette & Kidron News and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"beeching"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_daltonkidronn_search.search",
  "inputs": {
    "search": "beeching",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.daltonkidronnews.com.

