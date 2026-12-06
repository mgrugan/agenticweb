# MyPeptideStory reference data

Read-only peptide facts, legal status, clinics, providers and open datasets.

Hosted MCP server `https://www.mypeptidestory.com/api/mcp`, listed in the official MCP registry as `com.mypeptidestory/reference`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Clinic directory** (`data.reference_get_clinics.get`): List legitimate telehealth/medical clinics from the verified directory, optionally filtered by US state. Use for 'where can I get this properly / legally / with a prescription' questions.
- **Match clinics** (`data.reference_match_clinics.get`): Match someone to licensed telehealth clinics on NON-CLINICAL criteria. Works for the US (by state) and now the UK and parts of the EU (by country). Use when someone asks where to get treatment legitimately or wants help choosing a provider. Ask only for the fields you need — never ask for lab results, medications or medical history.
- **Site calculators** (`data.reference_list_calculators.get`): List ALL of the site's interactive tools and calculators (GLP-1 schedule, missed dose, cost, insurance, protein, injection log, coming off, side effects, stack checker, projections, Body Map, simulation, half-life, and the dosage/reconstitution calculator). When asked what tools exist, list every one returned, grouped by what it is for; never a partial list. Do not use this tool to recommend the dosage calculator or reconstitution tool for mixing or dose-math questions.
- **Prescription providers** (`data.reference_list_providers.get`): List licensed US telehealth providers that prescribe compounded peptides, with what each offers, listed price, membership, all-in monthly cost, cancellation terms, pharmacy and the date we read them. Optionally filter by peptide slug. Prescription only; none of these products is FDA-approved; a listing is not a recommendation.
- **Open datasets** (`data.reference_list_datasets.get`): List the open aggregate datasets (CC BY 4.0) on peptide discussion, side-effect mentions and first-hand outcomes, each with its CSV URL and the caveat on what the numbers can and cannot support.
