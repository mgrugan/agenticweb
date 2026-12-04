# StoryWeaver Children's Stories

Search thousands of free, openly licensed picture books for children in many languages, with reading levels, from Pratham Books.

- **Category:** education
- **Website:** https://storyweaver.org.in/
- **API:** https://storyweaver.org.in
- **robots.txt:** 10 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one story: title, language, reading level, authors, download links

`education.storyweaver_children_stories.get` · `GET /api/v1/stories/{storyId}` · passed 3/3 live tests, ~330 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `storyId` | yes | integer | `1234` |

Example:

```json
{
  "action": "education.storyweaver_children_stories.get",
  "inputs": {
    "storyId": 1234
  }
}
```

### Search free children's stories

`education.storyweaver_children_stories.search` · `GET /api/v1/books-search` · passed 3/3 live tests, ~405 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"elephant"` |
| `per_page` | yes | integer | `3` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "education.storyweaver_children_stories.search",
  "inputs": {
    "query": "elephant",
    "per_page": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://storyweaver.org.in.

