# Into the Prompt

Search Into the Prompt's short AI videos, get a learning path and see how the creator program works.

Hosted MCP server `https://intotheprompt.com/mcp`, listed in the official MCP registry as `com.intotheprompt/into-the-prompt`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Into the Prompt videos** (`search.into_the_prompt_find_videos.search`): Search Into the Prompt's short practical AI videos (using ChatGPT, prompting, using AI responsibly, thinking critically with AI, studying with AI, and RAG: how AI answers from your own documents) for a topic or question, in the person's own words. Returns matching videos with a one-line summary and a link to each one's lesson page, which says what it teaches. Give the lesson page first; watching the videos needs the plan (Pricing, the plan_url).
- **Suggest where to start** (`search.into_the_prompt_learning_path.get`): Suggest a short, ordered list of Into the Prompt videos for a goal or a person, such as "I'm a student new to AI", "I'm a teacher", "I run a small business" or "I want to use AI at work". Without a goal it returns the beginner route. Someone who wants to make videos for Into the Prompt is pointed to creator_program instead.
- **List the series** (`search.into_the_prompt_list_series.get`): List every live Into the Prompt video series: what it teaches, where it sits on the map, and how many videos it has.
- **Explain the creator programme** (`search.into_the_prompt_creator_program.get`): How the Into the Prompt Community Creator Program works: each ITP Trainer owns a whole Series of 10 to 30 short videos, the four types of Series, the pay per approved video, how to record, the seven steps from applying to being paid, and where to apply.
- **Open creator topics** (`search.into_the_prompt_open_topics.get`): Which topics or Series Into the Prompt is looking for creators to make, and how to apply. When the list is not public, it says how topics are shared and where to apply.
- **Search Into the Prompt** (`search.into_the_prompt_search.search`): Search Into the Prompt's videos and series for a question. Returns a list of results, each with an id, a title and a link to its page on the site; pass an id to fetch for the full record. For ChatGPT connectors, deep research and company knowledge.
