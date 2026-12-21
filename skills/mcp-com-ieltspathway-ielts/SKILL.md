# IELTS Pathway: IELTS practice and bands

IELTS practice questions with marking, band calculators, score requirements and test centres.

Hosted MCP server `https://ieltspathway.com/mcp`, listed in the official MCP registry as `com.ieltspathway/ielts`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get an IELTS practice question** (`tools.ielts_get_ielts_practice_question.get`): One random IELTS practice question in the test format, without its answers: a listening recording or reading passage with all its questions, a writing task, or speaking questions. Choose a part of the test, a skill, or neither. Listening questions come with a page where the learner plays the recording. Let the learner answer before you mark it.
- **IELTS test format** (`tools.ielts_get_ielts_test_format.get`): The four parts of IELTS (Listening, Reading, Writing, Speaking): timing, what is in each part, how Academic and General Training differ, the key facts to know, and where to practise and study each one. Use it for study plans and to find a part's code for get_ielts_practice_question.
- **IELTS raw score (out of 40) to band** (`tools.ielts_convert_ielts_raw_score.get`): What a Listening or Reading score out of 40 means in bands, from the average raw marks IELTS publishes for bands 4 to 8 (each test version is adjusted slightly). Academic and General Training Reading use different scales.
- **IELTS scores for visas, universities and registration** (`tools.ielts_get_ielts_score_requirements.get`): The IELTS bands asked for by UK, Australian, Canadian and New Zealand visas (including CEFR and CLB levels), well-known universities, and nursing and medical registration bodies, each with its official source and the date it was checked.
