# Discourse Meta Community Forum

Read the latest and most popular discussions on the official Discourse community forum, by category or tag, to follow what community managers and forum owners are asking about.

- **Category:** social
- **Website:** https://docs.discourse.org/
- **API:** https://meta.discourse.org
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Most popular discussions over a period

`social.discourse_meta_forum_topics.get` · `GET /top.json` · passed 3/3 live tests, ~374 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `period` | no | string |  |

Example:

```json
{
  "action": "social.discourse_meta_forum_topics.get",
  "inputs": {}
}
```

### Most recently active discussions

`social.discourse_meta_forum_topics2.get` · `GET /latest.json` · passed 3/3 live tests, ~171 ms

Example:

```json
{
  "action": "social.discourse_meta_forum_topics2.get",
  "inputs": {}
}
```

### All forum categories with topic and post counts

`social.discourse_meta_forum_categories.get` · `GET /categories.json` · passed 3/3 live tests, ~177 ms

Example:

```json
{
  "action": "social.discourse_meta_forum_categories.get",
  "inputs": {}
}
```

### Discussions carrying a given tag

`social.discourse_meta_forum_topics3.get` · `GET /tag/{tag}.json` · passed 3/3 live tests, ~138 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tag` | yes | string | `"performance"` |

Example:

```json
{
  "action": "social.discourse_meta_forum_topics3.get",
  "inputs": {
    "tag": "performance"
  }
}
```

## Site map

Crawled 1 page(s) on https://docs.discourse.org.

