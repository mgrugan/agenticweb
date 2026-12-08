# Mediora Lab Catalog

Blood-test markers, lab panels, conditions & symptoms as agent tools. EN/RU/HE. Hosted.

Hosted MCP server `https://mcp.mediora.ai/mcp/catalog`, listed in the official MCP registry as `ai.mediora/mediora`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List blood-test markers** (`shopping.mediora_mediora_list_markers.get`): List every blood-test marker in the Mediora catalog. Returns slug + short name per entry. Use mediora__explain_marker for the full explainer.
- **List clinical conditions** (`shopping.mediora_mediora_list_conditions.get`): List every clinical condition in the Mediora catalog. Returns slug + name + ICD-10 code per entry. Use mediora__explain_condition for the full explainer.
- **Find a marker by name** (`shopping.mediora_mediora_lookup_marker.search`): Fuzzy-search markers by alias across EN/RU/HE. Useful when the upstream LLM has the lab's local name (e.g. "гликированный гемоглобин", "המוגלובין מסוכרר", "A1C") and needs to find the canonical Mediora slug.
- **List symptoms** (`shopping.mediora_mediora_list_symptoms.get`): List every patient-side symptom in the Mediora catalog (fatigue, joint pain, headache, etc.). Returns slug + short name. Use mediora__explain_symptom for the full triage-oriented explainer including the lab work-up a clinician would order.
- **List lab panels** (`shopping.mediora_mediora_list_panels.get`): List every lab panel in the Mediora catalog (CBC, lipid, comprehensive metabolic, thyroid, iron, liver, kidney, diabetes, vitamin, inflammation, hormone, bone, cardiac, electrolyte, adrenal, PSA/prostate). Returns slug + name + marker count. Use mediora__explain_panel for the markers a panel contains.
