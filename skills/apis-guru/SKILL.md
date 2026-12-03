# APIs.guru

Wikipedia for Web APIs. Repository of API definitions in OpenAPI format. **Warning**: If you want to be notified about changes in advance please join our [Slack channel](https://join.slack.com/t/mermade/shared_invite/zt-g78g7xir-MLE_CTCcXCdfJfG3CJe9qA). Client sample: [[Demo]](https://apis.guru/simp

- **Category:** data
- **Website:** https://APIs.guru
- **API:** https://api.apis.guru/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get basic metrics

`data.apis_guru_apis.get` · `GET /metrics.json` · passed 3/3 live tests, ~156 ms

Some basic metrics for the entire directory. Just stunning numbers to put on a front page and are intended purely for WoW effect :)

Example:

```json
{
  "action": "data.apis_guru_apis.get",
  "inputs": {}
}
```

### List all providers

`data.apis_guru_apis2.get` · `GET /providers.json` · passed 3/3 live tests, ~189 ms

List all the providers in the directory

Example:

```json
{
  "action": "data.apis_guru_apis2.get",
  "inputs": {}
}
```

### List all APIs for a particular provider

`data.apis_guru_apis3.get` · `GET /{provider}.json` · passed 3/3 live tests, ~156 ms

List all APIs in the directory for a particular providerName Returns links to the individual API entry for each API.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `provider` | yes | string | `"apis.guru"` |

Example:

```json
{
  "action": "data.apis_guru_apis3.get",
  "inputs": {
    "provider": "apis.guru"
  }
}
```

### List all serviceNames for a particular provider

`data.apis_guru_apis4.get` · `GET /{provider}/services.json` · passed 3/3 live tests, ~145 ms

List all serviceNames in the directory for a particular providerName

| Input | Required | Type | Tested with |
|---|---|---|---|
| `provider` | yes | string | `"apis.guru"` |

Example:

```json
{
  "action": "data.apis_guru_apis4.get",
  "inputs": {
    "provider": "apis.guru"
  }
}
```

## Site map

Crawled 3 page(s) on https://apis.guru.

## Not used

- `/specs/{provider}/{service}/{api}.json`: needs too many specific identifiers
- `/list.json`: failed live test: response exceeds 1000000 bytes
- `/specs/{provider}/{api}.json`: failed live test: HTTP 404

