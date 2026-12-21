# Stack Exchange (Stack Overflow)

Stack Overflow activity as a gauge of technology adoption: how many questions a technology tag has, the most popular tags, related technologies and top questions on a topic.

- **Category:** developer
- **Website:** https://api.stackexchange.com/docs
- **API:** https://api.stackexchange.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the most used technology tags

`developer.stack_exchange_technology.list` · `GET /2.3/tags` · passed 3/3 live tests, ~120 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `site` | yes | string | `"stackoverflow"` |
| `order` | no | string |  |
| `sort` | no | string |  |
| `pagesize` | no | integer | `5` |

Example:

```json
{
  "action": "developer.stack_exchange_technology.list",
  "inputs": {
    "site": "stackoverflow",
    "pagesize": 5
  }
}
```

### Get the number of questions for a technology tag

`developer.stack_exchange_technology.get` · `GET /2.3/tags/{tag}/info` · passed 3/3 live tests, ~88 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tag` | yes | string | `"kubernetes"` |
| `site` | yes | string | `"stackoverflow"` |

Example:

```json
{
  "action": "developer.stack_exchange_technology.get",
  "inputs": {
    "tag": "kubernetes",
    "site": "stackoverflow"
  }
}
```

### List technologies most often used together with a tag

`developer.stack_exchange_technology2.get` · `GET /2.3/tags/{tag}/related` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tag` | yes | string | `"rust"` |
| `site` | yes | string | `"stackoverflow"` |
| `pagesize` | no | integer | `5` |

Example:

```json
{
  "action": "developer.stack_exchange_technology2.get",
  "inputs": {
    "tag": "rust",
    "site": "stackoverflow",
    "pagesize": 5
  }
}
```

### Search questions on a topic, most voted first

`developer.stack_exchange_technology.search` · `GET /2.3/search/advanced` · passed 3/3 live tests, ~137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"terraform state"` |
| `site` | yes | string | `"stackoverflow"` |
| `order` | no | string |  |
| `sort` | no | string |  |
| `pagesize` | no | integer | `3` |

Example:

```json
{
  "action": "developer.stack_exchange_technology.search",
  "inputs": {
    "q": "terraform state",
    "site": "stackoverflow",
    "pagesize": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://api.stackexchange.com.

