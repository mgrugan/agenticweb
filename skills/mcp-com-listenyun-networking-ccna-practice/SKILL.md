# NetPractice CCNA

Free CCNA 200-301 practice questions with explanations, graded on the server, with study guides

Hosted MCP server `https://networking.listenyun.com/mcp`, listed in the official MCP registry as `com.listenyun.networking/ccna-practice`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a CCNA practice question** (`tools.ccna_practice_get_practice_question.get`): Returns one free CCNA practice question from NetPractice's public topic pages: its stem, any exhibits, the options with letters and how many to choose. The answer is not included; check_answer grades it. Each subtopic has one free question.
- **Get CCNA topic study material** (`tools.ccna_practice_get_topic_guide.get`): Returns a CCNA subtopic's study material from NetPractice: its description, concepts, official references and, for some subtopics, a written guide with a summary, a table and common questions, with a link to its page.
- **List CCNA topics** (`tools.ccna_practice_list_topics.get`): Lists the CCNA 200-301 exam versions NetPractice covers, with each version's domains and subtopics: the exam topic numbers, whether a free practice question and a written guide exist, and a link to the topic's page.
