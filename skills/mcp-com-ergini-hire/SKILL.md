# Ergini: hire an AI engineer

Turn a process you want automated into an AI blueprint with its typical price, then book Ergin.

Hosted MCP server `https://ergini.com/mcp`, listed in the official MCP registry as `com.ergini/hire`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List services** (`shopping.hire_list_services.get`): List the services Ergin offers (AI agent development, AI integration, AI workflow automation, MVP development, embedded engineer, custom software development), each with a one-line description and its page, plus the free discovery call. Every project is priced in writing after that call. Use it when the user asks what Ergin does.
- **Find matching use cases** (`shopping.hire_find_use_cases.search`): Search Ergin's library of worked AI use cases (support agents, invoice and document automation, sales and lead handling, internal knowledge assistants, MCP servers, legacy rescue and more) for the ones closest to a problem. Pass the problem in plain words, ideally with the systems involved (for example 'supplier invoices arrive by email and get typed into Xero'). Returns the best matches with a one-line summary, the slug, the page URL and the service it is built as.
- **List case studies** (`shopping.hire_list_case_studies.get`): List the products Ergin has shipped and written up as case studies at ergini.com/work, each with the customer's problem in one line, the fix in one line and the page URL. Use it when the user asks for proof, past work or examples.
- **Search Ergini's blog posts** (`shopping.hire_search_posts.search`): Find articles on ergini.com by the words of the question: the best matches first, each with its title, date, short answer, URL and Markdown link. Use get_post to read one.
