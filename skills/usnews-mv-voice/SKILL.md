# Mountain View Voice

The official website of Mountain View Voice: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.mv-voice.com
- **API:** https://www.mv-voice.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mountain View Voice

`media.usnews_mv_voice_news.search` · `GET /posts` · passed 3/3 live tests, ~1206 ms

Latest news, announcements and notices published on the official website of Mountain View Voice, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_mv_voice_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mountain View Voice

`media.usnews_mv_voice_pages.search` · `GET /pages` · passed 3/3 live tests, ~781 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mountain View Voice.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_mv_voice_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mountain View Voice

`media.usnews_mv_voice_search.search` · `GET /search` · passed 3/3 live tests, ~1932 ms

Search all news and pages on the official website of Mountain View Voice and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"injuries"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_mv_voice_search.search",
  "inputs": {
    "search": "injuries",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mv-voice.com.

