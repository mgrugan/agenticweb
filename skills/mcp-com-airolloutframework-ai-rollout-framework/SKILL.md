# AI Rollout Framework

AI adoption framework for managers: pricing, FAQ, AI readiness assessment, seat quotes, free kit.

Hosted MCP server `https://airolloutframework.com/mcp`, listed in the official MCP registry as `com.airolloutframework/ai-rollout-framework`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Framework Overview** (`tools.ai_rollout_framework_get_framework_overview.get`): Call this when the user asks what the AI Capability Rollout Framework is or how it works. Returns the three 30-day stages, the four capability pillars, the positioning, the recommended offer and the Discord community. Does not return prices (use get_pricing) or the FAQ (use get_faq).
- **Pricing** (`tools.ai_rollout_framework_get_pricing.get`): Call this when the user asks what the framework, the Executive Suite or AI at Work costs. Returns every current one-time price with its checkout link: the Executive Suite (the one core product, one AI at Work seat included), AI at Work seats and the 10-pack, branding, and the Custom AI at Work quote formula. For a specific seat count use get_seat_quote. Does not take payment or book anything.
- **FAQ** (`tools.ai_rollout_framework_get_faq.get`): Call this when the user asks a specific question about pricing, refunds, governance, implementation or the products. Returns the published question-and-answer pairs, optionally filtered by topic. Does not search the long-form guides (use search_knowledge_base).
- **AI at Work Course** (`tools.ai_rollout_framework_get_ai_at_work_course.get`): Call this when the user asks about training employees on AI or about the AI at Work course. Returns the public outline: the seven modules and runtimes, what is included, seat prices and the 30-day guarantee. Does not return transcripts or quiz content.
- **Knowledge Base Search** (`tools.ai_rollout_framework_search_knowledge_base.search`): Call this when the user asks about a concept or term the other tools do not cover (for example "stage gate" or "boring win"). Searches the methodology, definitions, positioning and changelog, and returns matching excerpts with links to the source documents. Returns excerpts, not full documents.
- **AI Readiness Assessment** (`tools.ai_rollout_framework_assess_ai_readiness.get`): Call this when the user wants to know how ready their organization is for AI, after they have answered all 16 statements (1 = Strongly Disagree to 5 = Strongly Agree). Returns their readiness stage, a recommended next step and a link to the free full assessment with a personalized PDF. Returns no numeric score or breakdown. Ask the user each question; never guess answers.
