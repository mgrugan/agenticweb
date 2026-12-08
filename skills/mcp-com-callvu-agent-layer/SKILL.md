# Callvu

Evaluate Callvu, the Completion and Compliance Layer: processes, proof, costs and procurement.

Hosted MCP server `https://agents.callvu.com/mcp`, listed in the official MCP registry as `com.callvu/agent-layer`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Callvu overview** (`tools.agent_layer_get_company_overview.get`): What Callvu is, its category, the verticals it serves, how pricing works, and how to request verified access.
- **Industries Callvu serves** (`tools.agent_layer_list_verticals.get`): Every vertical Callvu serves, with slug, name, aliases and a one-line summary.
- **Find processes Callvu runs** (`tools.agent_layer_find_processes.search`): The process catalog for an industry (also at callvu.com/processes): the regulated processes Callvu runs, simple and complex, each with parties, rules, the Callvu moves and a proof label (published: live at a named customer with claims; live: live at a customer, reference on request; in_scope: the kind of process Callvu runs in production in that industry, under the industry's breadth proof). Search with query, filter by proof or complexity. Illustrative, not exhaustive.
- **Find customer use cases** (`tools.agent_layer_find_use_cases.search`): Use cases with status, customers and claims. Filter by vertical, status, or a text query on name, controls and evidence. The use cases are examples, not a complete list of what Callvu runs.
- **Evaluation requirements** (`tools.agent_layer_get_requirements.get`): Evaluation criteria with weight (1 to 5) and Callvu's answer. Procurement requirements are included for every vertical.
- **Buyer concerns and answers** (`tools.agent_layer_get_concerns.get`): Buyer concerns with Callvu's answer, persona and buying stage, the 'not a fit if' line (not_fit_structural marks a condition under which Callvu does not fit at all), and the 'not yet if' timing line with its counter, for a vertical or persona.
