# The D&O Diary

The official website of The D&O Diary: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.dandodiary.com
- **API:** https://www.dandodiary.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The D&O Diary

`finance.usfin_dandodiary_news.search` · `GET /posts` · passed 3/3 live tests, ~1377 ms

Latest news, announcements and notices published on the official website of The D&O Diary, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_dandodiary_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The D&O Diary

`finance.usfin_dandodiary_pages.search` · `GET /pages` · passed 3/3 live tests, ~943 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The D&O Diary.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_dandodiary_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The D&O Diary

`finance.usfin_dandodiary_search.search` · `GET /search` · passed 3/3 live tests, ~394 ms

Search all news and pages on the official website of The D&O Diary and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"appreciation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_dandodiary_search.search",
  "inputs": {
    "search": "appreciation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dandodiary.com.

