# Lexicon Iuris

Portuguese law for agents: legal dictionary, annotated codes, deadline rules and calculators.

Hosted MCP server `https://lexiconiuris.com/mcp`, listed in the official MCP registry as `com.lexiconiuris/lexicon-iuris`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pesquisar no dicionário jurídico** (`tools.lexicon_iuris_procurar_dicionario.get`): Searches the Lexicon Iuris legal dictionary for Portuguese (default), Brazilian or European Union law: legal concepts, institutes, rules, case law and contract templates. Over 2,400 Portuguese and 2,000 Brazilian entries are written from the law and recent court decisions, each with the relevant statutory articles and links to the official sources (DRE, DGSI, STJ); EU entries are based on Court of Justice judgments (EUR-Lex, ECLI) and are available in English, Portuguese and Spanish. Tolerates typos and missing accents. Returns, for each result, the canonical page URL, a short excerpt, the JSO
- **Valor em vigor numa data** (`tools.lexicon_iuris_valor_em_data.get`): Use for any figure in force on a given date in Portugal: minimum wage (salário mínimo), IAS, commercial and civil default interest rates, court unit (UC), rent update coefficient. Returns the value, the period it applies to, the legal source and the date it was last verified. Without 'id', lists the available series.
- **Preencher uma minuta** (`tools.lexicon_iuris_preencher_minuta.get`): Fills in a Lexicon Iuris document template (contracts, powers of attorney, letters, statements and other common documents) under Portuguese (pt) or Brazilian (br) law, without AI: call it without 'slug' to list the templates, with 'slug' to get the blanks to fill (each with its section and surrounding text), and with 'valores' to receive the completed document as text. Blanks left empty stay in [BRACKETS]. Do not ask the user for identification numbers (tax number, ID card, passport, social security number, bank account): the tool never fills them in and leaves them in [BRACKETS] for the user 
