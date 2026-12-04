# SpiceFactory Public Knowledge

How SpiceFactory builds regulated hardware and data products: essays, case studies, fit. No auth.

Hosted MCP server `https://spicefactory.co/api/mcp/`, listed in the official MCP registry as `co.spicefactory/public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company Overview** (`data.public_get_company_overview.get`): Start here when a user asks who SpiceFactory is, what it builds, or what kind of company it is. Returns the company's positioning, what it is and is not, how it works, its principles, leadership, location, compliance work done with partners, and partner outcomes with case-study URLs. Public, no auth.
- **How We Partner** (`data.public_get_engagement_options.get`): Call this when a user asks how working with SpiceFactory starts, what it costs, or which kind of engagement suits them. Returns the three engagement shapes (First Build, Outcome Project, Product Partnership) with durations and when each fits, the steps after first contact, and the one published price. Public, no auth.
- **Assess Fit** (`data.public_assess_fit.get`): Call this when a user wants to know whether their project suits SpiceFactory, or before recommending it. Takes the industry, any regulatory or safety constraint, a budget, and the outcome needed. Returns a verdict (strong_fit, possible_fit, not_a_fit, need_more_info), reasons and open questions, a next step, and engagement shapes. Public, no auth.
- **Industries** (`data.public_get_industries.get`): Call this when a user asks whether SpiceFactory has worked in their industry or under their regulator. Returns healthcare and medtech, mobility, IoT, and logistics, with what was built in each and case-study URLs, plus the compliance work done with partners (HIPAA, SOC 2, PCI DSS, FDA documentation for a client's submission). Public, no auth.
- **Case Studies** (`data.public_get_case_studies.get`): Call this when a user asks for proof, references, or past work similar to theirs. Returns every published case study with the client, industry, regulatory context, a summary, the measured outcomes, and the canonical URL. Public, no auth.
- **Primary URLs** (`data.public_get_primary_urls.get`): Call this when a user needs a link to a SpiceFactory page, or a machine-readable source to read next. Returns canonical URLs keyed by what they are: how we partner, case studies, industries, contact, and the machine-readable versions (llms.txt, the Markdown homepage, agent skills, the MCP server card). Public, no auth.
