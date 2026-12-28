# NCI Genomic Data Commons

List US National Cancer Institute research projects and anonymised cancer cases by disease type and primary site.

- **Category:** health
- **Website:** https://docs.gdc.cancer.gov/API/Users_Guide/Getting_Started/
- **API:** https://api.gdc.cancer.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### List cancer research projects

`health.us_nci_genomic_data_cancer.list` · `GET /projects` · passed 3/3 live tests, ~77 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `size` | yes | integer | `5` |
| `from` | no | integer |  |

Example:

```json
{
  "action": "health.us_nci_genomic_data_cancer.list",
  "inputs": {
    "size": 5
  }
}
```

### Get one project by id

`health.us_nci_genomic_data_cancer.get` · `GET /projects/{projectId}` · passed 3/3 live tests, ~233 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `projectId` | yes | string | `"TCGA-LUAD"` |

Example:

```json
{
  "action": "health.us_nci_genomic_data_cancer.get",
  "inputs": {
    "projectId": "TCGA-LUAD"
  }
}
```

### List cases

`health.us_nci_genomic_data_cancer2.list` · `GET /cases` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `size` | yes | integer | `3` |
| `from` | no | integer |  |

Example:

```json
{
  "action": "health.us_nci_genomic_data_cancer2.list",
  "inputs": {
    "size": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.gdc.cancer.gov.
Forms found: 3 (3 search).

