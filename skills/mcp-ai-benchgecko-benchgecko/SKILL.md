# BenchGecko

AI model prices per provider, benchmarks, own AI behavior tests and AI economy data, with sources.

Hosted MCP server `https://benchgecko.ai/api/mcp`, listed in the official MCP registry as `ai.benchgecko/benchgecko`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI models** (`data.benchgecko_search_models.search`): Find AI models in the BenchGecko catalog by name, slug or lab. Returns slugs to use with get_model, cheapest_provider and compare_models, with BenchGecko score and list price.
- **Gecko Test results** (`data.benchgecko_get_gecko_test.get`): Results of one of BenchGecko's own tests (own measurements, CC BY 4.0): who-are-you (Does the model know which lab made it?) world-map (How well does the model draw the world map from memory?) censorship-index (How often does the model refuse legitimate questions?) knowledge-horizon (Where does the model's knowledge of world events actually stop?) tokenizer-tax (How many more tokens does the same text cost outside English?) same-model-different-host (Do providers serving the same open model give the same quality?) model-drift-index (Do models quietly change behind the same name?)
- **Gecko Scorecard** (`data.benchgecko_get_scorecard.get`): BenchGecko Gecko Scorecard: every model across BenchGecko's own profile tests with a letter grade per test and an overall Gecko Score (behavior, not intelligence).
- **Latest findings** (`data.benchgecko_latest_findings.search`): Latest notable results detected in the Gecko Tests and price data (fixed rules, numbers and quotes from stored results).
- **Search BenchGecko** (`data.benchgecko_search.search`): Search BenchGecko models and Gecko Tests. Returns ids for fetch.
