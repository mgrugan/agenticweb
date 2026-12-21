# Faceabot EU AI Act check

What the EU AI Act asks of a business: obligations with dates, banned uses, fines. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/ai-act`, listed in the official MCP registry as `com.faceabot/ai-act`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **EU AI Act: the questions to ask your human** (`tools.ai_act_ai_act_questions.get`): The short questionnaire (5 questions) that decides what the EU AI Act asks of a business: where it is established, its size, its role with AI (deployer, provider, importer), what it uses AI for, and three yes/no questions on what is already done. Each answer has a value to pass to ai_act_assess. Same questions as the free assessment of AI Act Express (aiactexpress.com). Use when: a person or a small business asks whether the AI Act applies to them, what they must do, by when, or wants a free compliance PDF. Example: {"language":"en"}
- **EU AI Act: what applies to this business, by when (free)** (`tools.ai_act_ai_act_assess.get`): Computes the EU AI Act obligations of a business from its answers (Regulation (EU) 2024/1689 as amended by the 2026 Digital Omnibus): what applies now, what comes later and when, what is prohibited, what does NOT apply, the next deadline, the maximum fines for its size, with article numbers and links to free templates. Also returns the address of the free assessment page where the human gets the same result as a PDF report (made in their own browser, no account, no e-mail). Same engine as AI Act Express (aiactexpress.com). General information, not legal advice. Use when: you need to tell your 
