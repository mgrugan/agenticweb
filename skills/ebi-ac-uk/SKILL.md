# CROssBAR Data

# About CROssBAR & data **CROssBAR**: Comprehensive Resource of Biomedical Relations with Deep Learning Applications and Knowledge Graph Representations CROssBAR is a comprehensive system that integrates large-scale biomedical data from various resources e.g UniProt, ChEMBL, Drugbank, EFO, HPO, Inte

- **Category:** data
- **Website:** https://ebi.ac.uk
- **API:** https://www.ebi.ac.uk/Tools/crossbar
- **robots.txt:** 170 rules apply, crawl delay 10s
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get ChEMBL activities

`data.ebi_ac_activities.list` · `GET /activities` · passed 3/3 live tests, ~249 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `assayChemblId` | no | array |  |
| `limit` | no | integer | `10` |
| `moleculeChemblId` | no | array |  |
| `page` | no | integer |  |
| `pchemblValue` | no | number |  |
| `targetChemblId` | no | array |  |

Example:

```json
{
  "action": "data.ebi_ac_activities.list",
  "inputs": {
    "limit": 10
  }
}
```

### Get ChEMBL assays

`data.ebi_ac_assays.list` · `GET /assays` · passed 3/3 live tests, ~322 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `assayChemblId` | no | array |  |
| `assayOrg` | no | array |  |
| `assayType` | no | array |  |
| `limit` | no | integer | `10` |
| `page` | no | integer |  |
| `targetChemblId` | no | array |  |

Example:

```json
{
  "action": "data.ebi_ac_assays.list",
  "inputs": {
    "limit": 10
  }
}
```

### Drugs collected from Drugbank

`data.ebi_ac_drugs.list` · `GET /drugs` · passed 3/3 live tests, ~1362 ms

drugs collected from Drugbank

| Input | Required | Type | Tested with |
|---|---|---|---|
| `accession` | no | array |  |
| `chemblId` | no | array |  |
| `identifier` | no | array |  |
| `limit` | no | integer | `10` |
| `name` | no | array |  |
| `page` | no | integer |  |
| `pubchemCid` | no | array |  |

Example:

```json
{
  "action": "data.ebi_ac_drugs.list",
  "inputs": {
    "limit": 10
  }
}
```

### Get EFO diseases data

`data.ebi_ac_efo_disease_terms.get` · `GET /efo` · passed 3/3 live tests, ~399 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `doid` | no | array |  |
| `label` | no | array |  |
| `limit` | no | integer | `10` |
| `mesh` | no | array |  |
| `oboId` | no | array |  |
| `omimId` | no | array |  |
| `page` | no | integer |  |
| `synonym` | no | array |  |

Example:

```json
{
  "action": "data.ebi_ac_efo_disease_terms.get",
  "inputs": {
    "limit": 10
  }
}
```

### Get HPO phenotypes data

`data.ebi_ac_hpo.get` · `GET /hpo` · passed 3/3 live tests, ~931 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `genesymbol` | no | array |  |
| `hpotermname` | no | array |  |
| `limit` | no | integer | `10` |
| `page` | no | integer |  |
| `synonym` | no | array |  |

Example:

```json
{
  "action": "data.ebi_ac_hpo.get",
  "inputs": {
    "limit": 10
  }
}
```

### Molecular Interactions collected from IntAct

`data.ebi_ac_intact.get` · `GET /intact` · passed 3/3 live tests, ~324 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `accession` | no | array |  |
| `confidence` | no | number |  |
| `gene` | no | array |  |
| `limit` | no | integer | `10` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "data.ebi_ac_intact.get",
  "inputs": {
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://ebi.ac.uk.
Forms found: 2 (2 search).

