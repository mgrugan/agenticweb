# Hugging Face Hub

Track which AI models, datasets and demo apps are trending or most downloaded on Hugging Face, and look up downloads and likes for any model.

- **Category:** developer
- **Website:** https://huggingface.co/docs/hub/api
- **API:** https://huggingface.co
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search AI models, most downloaded first

`developer.hugging_face_hub_models.search` · `GET /api/models` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bert"` |
| `sort` | no | string |  |
| `direction` | no | integer |  |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "developer.hugging_face_hub_models.search",
  "inputs": {
    "search": "bert",
    "limit": 5
  }
}
```

### AI models trending right now

`developer.hugging_face_hub_trends.list` · `GET /api/models` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sort` | yes | string | `"trendingScore"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "developer.hugging_face_hub_trends.list",
  "inputs": {
    "sort": "trendingScore",
    "limit": 5
  }
}
```

### Search datasets, most downloaded first

`developer.hugging_face_hub_datasets.search` · `GET /api/datasets` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sentiment"` |
| `sort` | no | string |  |
| `direction` | no | integer |  |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "developer.hugging_face_hub_datasets.search",
  "inputs": {
    "search": "sentiment",
    "limit": 5
  }
}
```

### Search demo apps (Spaces), most liked first

`developer.hugging_face_hub_spaces.search` · `GET /api/spaces` · passed 3/3 live tests, ~209 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"chatbot"` |
| `sort` | no | string |  |
| `direction` | no | integer |  |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "developer.hugging_face_hub_spaces.search",
  "inputs": {
    "search": "chatbot",
    "limit": 5
  }
}
```

### One model: downloads, likes, task, tags

`developer.hugging_face_hub_models.get` · `GET /api/models/{org}/{model}` · passed 3/3 live tests, ~92 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `org` | yes | string | `"google-bert"` |
| `model` | yes | string | `"bert-base-uncased"` |

Example:

```json
{
  "action": "developer.hugging_face_hub_models.get",
  "inputs": {
    "org": "google-bert",
    "model": "bert-base-uncased"
  }
}
```

## Site map

Crawled 3 page(s) on https://huggingface.co.
Forms found: 1 (0 search).

