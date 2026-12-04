# Polemia

Make free live phone quizzes on any topic, find ready-made ones, and get a join link.

Hosted MCP server `https://polemia.ai/mcp`, listed in the official MCP registry as `ai.polemia/quiz`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find ready-made Polemia quizzes** (`search.quiz_find_quizzes.search`): Search Polemia's free public library of ready-made quizzes. Instant and free. Use it when the user wants a quiz on a common topic and does not need a new one written. Returns up to 10 quizzes, each with a title, question count, kind, language and play_url (the quiz's page, where the user starts a live game with it).
- **Polemia question of the day** (`search.quiz_daily_question.get`): Today's Polemia question: one opinion question a day, answered anonymously by people all over the world. Free. Use it when the user wants a question of the day, a conversation starter, or to see what the world thinks. Returns the question, its answer options and answer_url, where the user votes and then sees everyone's results.
