# LIDO EDU · Study in China

Checked study-in-China facts for Indonesian students: deadlines, fees, programmes, official links.

Hosted MCP server `https://china.lidoedu.com/mcp`, listed in the official MCP registry as `com.lidoedu/study-in-china`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Chinese language programmes in China** (`tools.study_in_china_search_programmes.search`): Lists the programmes LIDO EDU has checked (now: spring 2027 Chinese language programmes at a few universities), sorted into can_apply_now / check_first / not_a_fit_now for the student. Give age for a firm answer. Every value comes from the university's official page.
- **Answers to common questions** (`tools.study_in_china_search_answers.search`): Searches LIDO EDU's checked answers to common questions from Indonesian families about studying in China: scholarships, CSCA, HSK, studying without HSK, sending money, documents and more. Returns up to 5 answers with what is not confirmed yet, the next step and official sources. With no match it lists every question.
- **Checked facts about a university** (`tools.study_in_china_get_university_facts.get`): Checked facts about one Chinese university: tuition and fees, deadlines, entry requirements, documents, programmes and scholarships, each with its intake year and official source. Without a university it lists every university covered.
- **Upcoming checked deadlines** (`tools.study_in_china_list_deadlines.get`): Upcoming application deadlines (and CSCA dates) that LIDO EDU has checked, soonest first, with days left by Beijing date and the official source. Filter by study level or university.
- **Checked facts on scholarships, exams and rules** (`tools.study_in_china_get_topic_facts.get`): Checked facts that belong to no single university: scholarship schemes (Chinese Government Scholarship, provincial and city scholarships), the CSCA and HSK exams, China and Indonesia rules (nationality, visa, documents), and city living costs. Each fact has its intake year and official source. With no filter it lists what is covered.
- **Search china.lidoedu.com** (`tools.study_in_china_search_site.search`): Searches every page, article and checked fact on china.lidoedu.com, the same index as the site's own search. Returns titles, short text and links. Use it for topics the other tools do not cover, such as visas, residence permits, cities, tuition overviews or articles.
