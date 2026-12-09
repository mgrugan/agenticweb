# Speakeroo speaking coach

AI speaking coach: feedback on speeches from text or audio, plus topics, pronunciation and rubrics.

Hosted MCP server `https://mcp.speakeroo.app/mcp`, listed in the official MCP registry as `app.speakeroo/speaking-coach`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Analyze a speech transcript** (`tools.speaking_coach_analyze_transcript.get`): Coach a speech from its text. Returns weak and filler words with firmer alternatives, rhetorical devices, delivery and rhetoric feedback, grammar/vocabulary/coherence scores (1-10) on the Speakeroo rubric, and word-level issues with the excerpt and a fix. Text cannot show pace, pauses, pitch or pronunciation; use analyze_speech with a recording for those. Free, 5 text analyses a day per network, or per account when signed in, shared with refine_transcript.
- **Restructure a speech** (`tools.speaking_coach_refine_transcript.get`): Return a restructured version of a speech, using the structure that fits it best (PREP, STAR, problem-solution, rule of three and others). Returns the new sections, the structure with a 1-10 score for how well the original already followed it, a summary of what changed and one delivery tip. Shares the daily text allowance with analyze_transcript.
- **Get speech topics** (`tools.speaking_coach_get_speech_topics.get`): Random speech topics to practise with: impromptu, persuasive, informative, presentation, IELTS Speaking Part 1 questions or Part 2 cue cards.
- **How to pronounce a word** (`tools.speaking_coach_how_to_pronounce.get`): How to pronounce an English word Speakeroo has a guide for: IPA, a plain respelling, syllables with the stressed one, sound tips, a note on the usual mistake and two example sentences. For a word without a guide, found is false and similarWords lists guides that start the same way.
- **Get a speaking rubric** (`tools.speaking_coach_get_speaking_rubric.get`): A four-level speaking rubric teachers use for speaking homework: fluency, pronunciation, vocabulary range and task completion, with a descriptor for every level. analyze_transcript and analyze_speech score on Speakeroo's own 1-10 rubric.
