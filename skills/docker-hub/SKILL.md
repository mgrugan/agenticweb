# Docker Hub

Look up software images on Docker Hub: how many times an image was pulled, its star count and latest versions, and search images by keyword.

- **Category:** developer
- **Website:** https://docs.docker.com/reference/api/hub/latest/
- **API:** https://hub.docker.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search images by keyword with pull and star counts

`developer.docker_hub_images.search` · `GET /v2/search/repositories/` · passed 3/3 live tests, ~232 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"nginx"` |
| `page_size` | no | integer | `5` |

Example:

```json
{
  "action": "developer.docker_hub_images.search",
  "inputs": {
    "query": "nginx",
    "page_size": 5
  }
}
```

### Pull count, stars and description of an image

`developer.docker_hub_images.get` · `GET /v2/repositories/{namespace}/{name}` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `namespace` | yes | string | `"library"` |
| `name` | yes | string | `"nginx"` |

Example:

```json
{
  "action": "developer.docker_hub_images.get",
  "inputs": {
    "namespace": "library",
    "name": "nginx"
  }
}
```

### Most recently updated versions (tags) of an image

`developer.docker_hub_images2.get` · `GET /v2/repositories/{namespace}/{name}/tags` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `namespace` | yes | string | `"library"` |
| `name` | yes | string | `"nginx"` |
| `page_size` | no | integer | `5` |

Example:

```json
{
  "action": "developer.docker_hub_images2.get",
  "inputs": {
    "namespace": "library",
    "name": "nginx",
    "page_size": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://docs.docker.com.
Forms found: 2 (0 search).
Publishes llms.txt.

