# Emora Health

Find kids' and teens' mental health clinicians, check availability, get booking links and costs.

Hosted MCP server `https://www.emorahealth.com/api/mcp/v1`, listed in the official MCP registry as `com.emorahealth/mental-health-care`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search care resources** (`search.mental_health_care_search_care_resources.search`): [Step 2 of explore_information] Searches Emora's clinician-reviewed resources for parents by words: articles on behavior, conditions, treatment and medication, free self-tests, activities, condition and specialty pages, and clinical insights. Each result has a type, title, description and URL to cite. Use when: A parent wants to understand something (a behavior, a condition, a treatment, a medication question) or asks for a test, worksheet or activity. Don't use when: The parent wants a clinician: search_providers or recommend_care. Example: search_care_resources({ query: 'social anxiety test 
- **Get a cost estimate** (`search.mental_health_care_get_cost_estimate.get`): [Step 1 of cost_check] Returns a general cost range and a link to the cost estimate page, pre-filled with the plan and service, where the family sees the exact amount for their plan. Use when: A parent asks what care costs, about a copay, or whether a plan is covered. Example: get_cost_estimate({ insurance: 'Aetna', service: 'adhd-testing' })
- **Get an overview of Emora** (`search.mental_health_care_get_emora_overview.get`): [Step 1 of explore_information · optional] Describes Emora Health: services, states served, insurance accepted, ages seen, how care works, and how to reach the care team. Use when: A parent asks what Emora is, what it offers, where it works, or which plans it takes. Example: get_emora_overview({})
- **Crisis resources (988, 911, Crisis Text Line)** (`search.mental_health_care_get_crisis_resources.get`): [Step 1 of crisis] Returns 911, the 988 Suicide & Crisis Lifeline and the Crisis Text Line, for a child or teen in danger now. Use when: Any mention of self-harm, suicidal thoughts, or someone in immediate danger. Example: get_crisis_resources({})
