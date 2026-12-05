# Terraform Registry

List and search public Terraform modules for building cloud infrastructure.

- **Category:** developer
- **Website:** https://developer.hashicorp.com/terraform/registry/api-docs
- **API:** https://registry.terraform.io
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List modules

`developer.ref_terraform_regist_terraform.list` · `GET /v1/modules` · passed 3/3 live tests, ~104 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `3` |
| `provider` | no | string |  |

Example:

```json
{
  "action": "developer.ref_terraform_regist_terraform.list",
  "inputs": {
    "limit": 3
  }
}
```

### Search modules

`developer.ref_terraform_regist_terraform.search` · `GET /v1/modules/search` · passed 3/3 live tests, ~671 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"bigquery"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "developer.ref_terraform_regist_terraform.search",
  "inputs": {
    "q": "bigquery",
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://developer.hashicorp.com.

