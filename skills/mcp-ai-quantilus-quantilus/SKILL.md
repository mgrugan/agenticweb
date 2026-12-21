# Quantilus

Ask Quantilus about AI and software projects, see past work, and request a call.

Hosted MCP server `https://quantilus.ai/mcp`, listed in the official MCP registry as `ai.quantilus/quantilus`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Quantilus** (`tools.quantilus_company_profile.get`): Facts about Quantilus as a possible partner: size, history, locations, how it works with a client's team, security, AI models, client results, and the cases where another choice is better. Use it when someone asks who Quantilus is, why a company would or would not hire it, or how it handles a topic such as security.
- **Search Quantilus** (`tools.quantilus_search.search`): Search everything Quantilus publishes: services, private AI, security, projects by industry, case studies, FAQ, articles. Returns the best matching passages with page ids for `fetch`.
- **List services** (`tools.quantilus_list_services.get`): List what Quantilus offers, with a very general cost guide by project size.
- **Security and privacy answers** (`tools.quantilus_security_and_privacy.get`): How Quantilus protects a client's data: access, encryption, keys, code and monitoring, who owns the accounts, where prompts go, private AI options, and which frameworks it builds to (HIPAA, FERPA, GDPR, SOC 2, FedRAMP). Use it for security, privacy, compliance or vendor review questions.
