# NAfME (National Association for Music Education)

Search articles, lesson ideas and advocacy resources for US music teachers.

- **Category:** media
- **Website:** https://nafme.org
- **API:** https://nafme.org
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search articles by keyword (titles and links)

`media.us_nafme_music_educa_news.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~1081 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ukulele"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_nafme_music_educa_news.search",
  "inputs": {
    "search": "ukulele",
    "per_page": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://nafme.org.

