# Freudly psychological tests

Find psychological self-assessment tests in English, Spanish and Russian, with links to take them.

Hosted MCP server `https://freudly.ai/mcp`, listed in the official MCP registry as `ai.freudly/tests`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search psychological tests** (`search.tests_search_tests.search`): Search the Freudly catalogue of psychological self-assessment tests (personality, anxiety, depression, burnout, relationships, IQ and more). Filter by keywords, topic, language (en, es, ru, de), maximum duration in minutes and maximum number of questions. Returns test ids, short summaries, duration, number of questions, topics and the URL where each test is taken.
- **Get test details** (`search.tests_get_test_info.get`): Details of one Freudly test by id: description, instructions, the scales it measures, authors and sources, limitations, what the user needs to get the result, and the URL where the test is taken.
