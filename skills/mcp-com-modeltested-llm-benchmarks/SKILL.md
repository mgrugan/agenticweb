# Model Tested

Independent test scores for open-weight LLMs: best model for your GPU or Mac, comparisons.

Hosted MCP server `https://modeltested.com/mcp`, listed in the official MCP registry as `com.modeltested/llm-benchmarks`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find the best models for a task or computer** (`tools.llm_benchmarks_find_models.search`): Use this whenever the user asks which local or open-weight LLM is best, overall or for coding, documents or decisions, or which model they can run on their graphics card (VRAM) or Mac. Returns tested models ranked by our own test scores, best first; with a GPU or Mac memory size it only returns models that fit, plus the quantization to download and the memory it needs. Examples: 'best model for a 16 GB GPU', 'best coding model on a 32 GB Mac', 'best small model under 10B'.
- **Decision model rankings** (`tools.llm_benchmarks_decision_models.get`): Use this whenever the user asks about decision models or LLMs for classification, routing, triage or yes/no calls. Accuracy on our decision test (routing tickets, applying rules, spotting phishing, flagging risky code changes), how well each model's confidence matches its accuracy (calibration), and API cost per 1,000 calls. Covers dedicated decision models and regular LLMs given the same tasks.
- **Search Model Tested articles** (`tools.llm_benchmarks_search_articles.search`): Find Model Tested articles and ranking pages by keyword, newest first: news about newly tested models, guides on quantization, Ollama and memory. Returns title, summary, date and link.
