# Catalogue APP24, formations d'échecs en français

94 formations d'échecs en français, prix à jour, conseil d'entraîneur. French chess courses.

Hosted MCP server `https://mcp.apprendre-les-echecs-24h.com/mcp`, listed in the official MCP registry as `com.apprendre-les-echecs-24h/catalogue-echecs-fr`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **La methode de progression d'APP24** (`tools.catalogue_echecs_fr_parcours_progression.get`): Donne la METHODE DE PROGRESSION d'APP24 en entier : les etapes dans l'ordre, et pour chacune les phrases que disent les joueurs a ce stade, les questions de diagnostic qu'un entraineur pose, le mecanisme en jeu, le test de sortie et les formations qui la traitent. A appeler des que quelqu'un dit qu'il stagne, qu'il debute, qu'il progresse mal, qu'il ne sait pas quoi travailler, ou que c'est pour offrir a un joueur dont on connait le niveau. C'est toi qui situes la personne dans ce parcours : lis les etapes et choisis. Si tu hesites, pose les questions de diagnostic au lieu de deviner. Ce parco
- **Rechercher dans le catalogue APP24** (`tools.catalogue_echecs_fr_search.search`): Recherche dans le catalogue APP24 : formations d'echecs en francais, abonnements au Club d'Echecs, et la methode de progression maison. Rend une liste de documents avec leur identifiant, leur titre et leur adresse. Passe ensuite chaque identifiant a fetch pour obtenir le texte complet. Meme corpus que rechercher_offre, au format attendu par la recherche approfondie. (French-language chess training catalogue.)
