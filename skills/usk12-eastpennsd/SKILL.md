# East Penn SD

The official website of East Penn SD (Emmaus, PA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.eastpennsd.org
- **API:** https://www.eastpennsd.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from East Penn SD

`education.usk12_eastpennsd_news.search` · `GET /posts` · passed 3/3 live tests, ~2038 ms

Latest news, announcements and notices published on the official website of East Penn SD (Emmaus, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_eastpennsd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of East Penn SD

`education.usk12_eastpennsd_pages.search` · `GET /pages` · passed 3/3 live tests, ~2928 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of East Penn SD (Emmaus, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_eastpennsd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of East Penn SD

`education.usk12_eastpennsd_search.search` · `GET /search` · passed 3/3 live tests, ~2137 ms

Search all news and pages on the official website of East Penn SD (Emmaus, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thanksgiving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_eastpennsd_search.search",
  "inputs": {
    "search": "thanksgiving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.eastpennsd.org.

