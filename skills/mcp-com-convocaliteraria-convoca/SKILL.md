# Convoca

Open literary prizes and contests in Spanish and Catalan, with winners and awarded books.

Hosted MCP server `https://convocaliteraria.com/mcp`, listed in the official MCP registry as `com.convocaliteraria/convoca`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar convocatorias abiertas** (`tools.convoca_buscar_convocatorias.get`): Busca convocatorias de premios y concursos literarios con el plazo abierto: por texto, género, lengua, plazo, edad de quien escribe, cuota, dotación y ámbito. Devuelve primero las que cierran antes, con su página en Convoca y sus bases. Un null no consta en la fuente. Cada convocatoria dice en por_comprobar qué filtro pasa solo porque el dato no consta (compruébalo en las bases), y fuera_por_no_constar cuenta las que un filtro dejó fuera por no tener el dato. Los premios a los que no se presenta quien escribe, porque las candidaturas las proponen terceros, no salen: fuera_por_designacion dice 
- **Buscar premios** (`tools.convoca_buscar_premios.get`): Encuentra premios literarios por nombre, quien convoca, género o lengua, tengan o no la convocatoria abierta. Devuelve su identificador (slug) para ver_premio.
- **Palmarés** (`tools.convoca_palmares.get`): Quién ganó los premios literarios que sigue Convoca: año, obra, autoría y libro publicado, con la fuente donde se anunció el fallo. Solo fallos validados a mano o con dos fuentes. Filtra por premio, autoría, obra o año.
- **Libros premiados** (`tools.convoca_libros_premiados.get`): Libros publicados que han ganado un premio literario, del más reciente al más antiguo, con editorial, ISBN, fecha y su ficha en Convoca. Filtra por texto (título, autoría o premio), lengua del libro y año.
