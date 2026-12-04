# com.dataengineerprofessional/guide-registry

Read-only Bicycle Guide registry: published guides, homes, taxonomy, capability spine. No auth.

Hosted MCP server `https://dataengineerprofessional.com/mcp`, listed in the official MCP registry as `com.dataengineerprofessional/guide-registry`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the guide registry** (`data.guide_registry_list_guides.get`): List the bicycle.guide registry — every guide's home, status, access, standard, syndication and grounding, plus the distribution roll-up (including guides homed to a property with no rendering surface).
- **Get the guide program's vocabulary** (`data.guide_registry_list_taxonomy.get`): Get the bicycle.guide vocabulary — domains, shelves (with live guide counts), series, personas, guide_types, and the classification conventions (pillar/spoke, discriminant home, bicycle-guide-serves-all) as machine-readable data rather than prose.
- **Traverse the capability spine (books · guides · KSAO elements · jobs)** (`data.guide_registry_list_capabilities.get`): Traverse the capability spine joining books, guides (capability packages), KSAO-grade elements and jobs. Use min_guides=2 for the cross-cutting capabilities that span many guides, role=<role> for what a job requires, capability_detail=<slug> for one package with its elements and books hydrated. ksao_type/canon_component_id are null by design where unresolved — treat null as 'not yet joined', never as 'no link'.
- **Search guides, or refuse with the nearest owned** (`data.guide_registry_search_guides.search`): Search published guides by topic. Returns matches, or a structured refusal with the nearest owned guides and the missing topic. No model call. Filter by persona or category.
- **List cross-book disagreements** (`data.guide_registry_list_disagreements.get`): Where does the field disagree? Returns cross-book tension names and the books on each pole (title, author, library_id) plus the guide URL. Filter by slug, persona, or category. Names and provenance only — no passages.
- **List organizational conditions** (`data.guide_registry_list_conditions.get`): List organizational conditions (identity, label, guide count, causal-role counts). Filter by draft domain, subdomain, or causal_role (driver|mediator|outcome). Names and counts only — no addresses, no passages.
