# datadiscovery.nlm.nih.gov

Open data published by datadiscovery.nlm.nih.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://datadiscovery.nlm.nih.gov
- **API:** https://datadiscovery.nlm.nih.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### MEDLINE/PubMed Baseline Statistics: Min/Max Report

`government.datadiscovery_nlm_ni_top1.get` · `GET /resource/xtvu-8j6w.json` · passed 3/3 live tests, ~1546 ms

*A file containing all Min/Max Baseline Reports for 2005-2023 in their original format is available in the Attachments section below. A second file includes a separate set of reports, made available from 2002-2017, that did not include OLDMEDLINE records.* MEDLINE/PubMed annual statistical reports are based upon the data elements in the baseline versions of MEDLINE®/PubMed are…

Example:

```json
{
  "action": "government.datadiscovery_nlm_ni_top1.get",
  "inputs": {}
}
```

### MeSH 2023 - New Headings with Scope Notes

`government.datadiscovery_nlm_ni_top2.get` · `GET /resource/aqtu-bnvm.json` · passed 3/3 live tests, ~1590 ms

This dataset includes all newly added MeSH Main Headings for 2023. Headings play a central role in MeSH vocabulary as a unit of Indexing and retrieval. With the exception of Class 3 Descriptors, all descriptors are organized into a numbered tree structure or hierarchy that allows users to browse in a orderly fashion from broader to narrower topics. Scope Notes provide a concis…

Example:

```json
{
  "action": "government.datadiscovery_nlm_ni_top2.get",
  "inputs": {}
}
```

### MEDLINE/PubMed Baseline Statistics: Misc Report

`government.datadiscovery_nlm_ni_top3.get` · `GET /resource/tap4-sm6y.json` · passed 3/3 live tests, ~1151 ms

*A file containing all Misc Baseline Reports for 2018-2023 in their original format is available in the Attachments section below.* MEDLINE/PubMed annual statistical reports are based upon the data elements in the baseline versions of MEDLINE®/PubMed are available. For each year covered the reports include: total citations containing each element; total occurrences of each ele…

Example:

```json
{
  "action": "government.datadiscovery_nlm_ni_top3.get",
  "inputs": {}
}
```

### MeSH Publication Types

`government.datadiscovery_nlm_ni_top4.get` · `GET /resource/vwzh-6q7y.json` · passed 3/3 live tests, ~1476 ms

(Last updated - 2023) Publication Types (Publication Characteristics) are Descriptors that indicate what an indexed item is, (i.e., its genre, rather than what it is about - for example, Historical Article). They may include Publication Components, such as Charts; Publication Formats, such as Editorial; and Study Characteristics, such as Clinical Trial. They function as metada…

Example:

```json
{
  "action": "government.datadiscovery_nlm_ni_top4.get",
  "inputs": {}
}
```

### Search the datasets published on datadiscovery.nlm.nih.gov

`government.datadiscovery_nlm_ni_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"datadiscovery.nlm.nih.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.datadiscovery_nlm_ni_datasets.search",
  "inputs": {
    "domains": "datadiscovery.nlm.nih.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on datadiscovery.nlm.nih.gov

`government.datadiscovery_nlm_ni_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"xtvu-8j6w"` |

Example:

```json
{
  "action": "government.datadiscovery_nlm_ni_rows.get",
  "inputs": {
    "dataset_id": "xtvu-8j6w"
  }
}
```

## Site map

Crawled 1 page(s) on https://datadiscovery.nlm.nih.gov.
Forms found: 2 (2 search).
OpenSearch: https://datadiscovery.nlm.nih.gov/opensearch.xml

