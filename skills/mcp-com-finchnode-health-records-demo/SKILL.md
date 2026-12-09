# FinchNode Synthetic Health Records

Synthetic EHR: medications, labs, conditions, allergies, immunizations, FHIR R4. No API key.

Hosted MCP server `https://api.finchnode.com/demo/mcp`, listed in the official MCP registry as `com.finchnode/health-records-demo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List synthetic demo scenarios** (`developer.health_records_demo_list_demo_scenarios.get`): Use this first to choose a fictional scenario: 12 record, behavior (consent, rate-limit, and source-failure errors), and Connect session cases, each with its subject, categories, what it exercises, and links. Pass an id as scenario to the other demo tools. No clinical data. The controls and exercises fields describe the authenticated FinchNode sandbox; this accountless demo cannot perform them.
- **Get platform-shaped synthetic health record** (`developer.health_records_demo_get_demo_health_record.get`): Get any mix of demographics, medications, conditions, labs, vitals, allergies, immunizations, encounters in one call — prefer this over several single-category tools. Builds a record view using the authenticated API normalized data shape (schemaVersion 2). Fictional patients only; pick one with scenario. Consent and sync are simulated, with no usable change cursor. Empty categories describe the fixture only.
- **Get synthetic health record** (`developer.health_records_demo_get_demo_record.get`): Legacy categorized FHIR response. Kept compatible for existing prototypes. For normalized platform-shaped data, use get_demo_health_record. Fictional patients only; pick one with scenario.
- **Get synthetic FHIR Bundle** (`developer.health_records_demo_get_demo_fhir_bundle.get`): Use this when a prototype or test needs the complete fictional FinchNode FHIR R4 Bundle for one scenario and its resource references. Behaviors apply to record reads only, so every scenario returns its Bundle.
- **Search synthetic FHIR resources** (`developer.health_records_demo_search_demo_fhir.search`): Use this to get all resources of one FHIR R4 type for one synthetic scenario's patient (baseline-adult unless patient_id names another).
- **Simulate FinchNode Connect** (`developer.health_records_demo_simulate_demo_connect.get`): Use this to prototype the FinchNode connection journey. Returns a non-persistent synthetic session: complete for a record or behavior scenario, or the connect-cancelled or connect-failed outcome with no patient.
