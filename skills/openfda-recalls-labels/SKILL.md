# openFDA

US Food and Drug Administration data: drug and food recalls, and official drug labels (uses, warnings, dosage).

- **Category:** health
- **Website:** https://open.fda.gov/apis/
- **API:** https://api.fda.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Has this medicine been recalled?

`health.openfda_recalls_labe_recalls.search` · `GET /drug/enforcement.json` · passed 3/3 live tests, ~238 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"product_description:ibuprofen"` |
| `limit` | no | integer | `2` |
| `sort` | no | string |  |

Example:

```json
{
  "action": "health.openfda_recalls_labe_recalls.search",
  "inputs": {
    "search": "product_description:ibuprofen",
    "limit": 2
  }
}
```

### Food product recalls in the US

`health.openfda_recalls_labe_recalls2.search` · `GET /food/enforcement.json` · passed 3/3 live tests, ~262 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"product_description:peanut"` |
| `limit` | no | integer | `2` |
| `sort` | no | string |  |

Example:

```json
{
  "action": "health.openfda_recalls_labe_recalls2.search",
  "inputs": {
    "search": "product_description:peanut",
    "limit": 2
  }
}
```

### Official label for a medicine (uses, warnings, dosage)

`health.openfda_recalls_labe_labels.search` · `GET /drug/label.json` · passed 3/3 live tests, ~223 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"openfda.brand_name:advil"` |
| `limit` | no | integer | `1` |

Example:

```json
{
  "action": "health.openfda_recalls_labe_labels.search",
  "inputs": {
    "search": "openfda.brand_name:advil",
    "limit": 1
  }
}
```

## Site map

Crawled 3 page(s) on https://open.fda.gov.

