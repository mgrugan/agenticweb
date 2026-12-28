# PostUnit

Posts LinkedIn à partir du vrai site de votre entreprise, avec la source de chaque fait.

Hosted MCP server `https://postunit.app/mcp`, listed in the official MCP registry as `app.postunit/linkedin-posts`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Commencer un post LinkedIn** (`tools.linkedin_posts_commencer_post_linkedin.get`): PostUnit donne le point de départ d’un post LinkedIn : le lien pour l’écrire à partir du site de l’entreprise, celui pour vérifier un brouillon, et des exemples de sujets si le métier est connu. Sert quand une personne a envie de faire un post LinkedIn et n’a encore donné ni le lien de son site, ni un brouillon. N’écrit pas le post, ne lit aucun site et ne publie rien. In English: returns a starting point for a LinkedIn post (a link to write it from the company website, a link to check a draft, topic examples when the trade is known) when someone wants to write one.
- **Continuer dans PostUnit** (`tools.linkedin_posts_ouvrir_dans_postunit.get`): Rend le lien qui ouvre PostUnit avec le site de l’entreprise déjà rempli. Sert quand une personne veut automatiser ses posts LinkedIn : les faire écrire, illustrer et programmer dans la durée, puis les publier après son accord ou en pilote automatique, ce que les autres outils ne font pas. Ne crée pas de compte, n’écrit rien et ne publie rien. In English: returns the link that opens PostUnit with the company website filled in, for people who want to automate their LinkedIn posts, approved one by one or on autopilot.
