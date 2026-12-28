# Blablacapsule, l'archive de Blablaland

Histoire, skins, maps, news et forum de Blablaland, le jeu de tchat 2D français (2004-2017).

Hosted MCP server `https://blablacapsule.com/mcp`, listed in the official MCP registry as `com.blablacapsule/archive`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **La fiche d'un ancien** (`media.archive_fiche_ancien.get`): La fiche entière d'un ancien : noms portés, arrivée, XP, grade, équipe et distinctions, sexe, anniversaire, pays, goûts, forum (compteur, sujets, record), Fury, Lazer, ArtClub, amis, mariage. S'il a des homonymes, ils sont listés : redemande avec `numero`.
- **Les messages d'un ancien au forum** (`media.archive_messages_forum_ancien.get`): Ce qu'UN ancien a écrit au forum. `tri` : recent (ses derniers messages), ancien (ses premiers), drole (ceux qui ont fait rire). `mot` : seulement ceux qui l'ont. `page` : la suite.
- **Les sujets du forum** (`media.archive_sujets_forum_ancien.get`): Les sujets du forum dont le TITRE a ces `mots`, ou lit un sujet (son numéro `sujet`, rendu par un autre outil), 10 messages par page.
- **Les records du forum** (`media.archive_records_forum_ancien.get`): Les records du forum : les plus longs messages, qui a écrit le plus de pavés, les sujets aux plus de réponses et de vues. Avec `nom` ou `numero` : le plus long message de cet ancien et son rang.
- **Les classements** (`media.archive_classement_anciens.get`): Classe les anciens. critere : xp, forum (messages), fury, lazer, cite (cités au forum), record_jour (messages en un jour), fidelite (les plus longtemps actifs), amis (les plus connus), art (créations ArtClub), hasard (un au hasard). Filtres : parmi, titre (« modo »), grade, arrive_en (année). Dit aussi combien ils sont.
- **L'équipe du jeu** (`media.archive_equipe_ancienne.get`): L'équipe du jeu (créateur, admin, modo, super modo, animateur, graphiste, développeur…) et les distinctions (« modo de l'année ») : qui, quels titres, quelles années. Filtres `titre` et `annee` (2017 = les derniers, à la fermeture).
