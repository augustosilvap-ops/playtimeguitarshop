# Arena Jovem: preparo da palavra (série "Uma Geração com Propósito")

Ferramenta para **quem vai pregar** as 18 palavras. Sem jogo, pontos ou ranking: o Augusto pediu para tirar (30/12/2026).
Desde 30/12/2026 é uma **área de membros aberta**: sem senha, com biblioteca de materiais para baixar (pedido do Augusto).
Prévia privada no artefato do Claude: https://claude.ai/artifact/E5d7G1GkXD6fGL2o51XwkU
Site público: **https://arena-jovem.pages.dev** (Cloudflare Pages, projeto `arena-jovem`, no ar desde 30/12/2026). Atualizar: `python3 montar_site.py PASTA_DOS_VIDEOS SAIDA https://arena-jovem.pages.dev --partes --sem-nomes`, testar, e seguir os três passos escritos em `publicar_cloudflare.py`. `--partes`: limite de 25 MiB por arquivo. `--sem-nomes`: a escala pública sai só com as equipes, até o Augusto dizer se os nomes das pessoas podem aparecer. `publicado.json` guarda o que subiu na primeira publicação: não apagar.

- `public/dados.js`: conteúdo da série (texto, pontos, contexto, palavras originais, dinâmica, músicas, vídeos, artes).
- `public/ideias.js`: abertura, ilustração e aplicação por ponto, cuidado ao pregar, apelo e oração. Pode editar à mão.
- `public/perguntas.js`: perguntas sobre o texto, com resposta.
- `public/app.js`: navegação, dados do pregador, abas Estudar, Ideias, Dinâmica, Música e vídeo, Artes e o Kit do culto.
- `public/roteiro.js`: montar o roteiro, ensaiar, pregar pelo celular, telão e Word.
- `public/materiais.js`: página Materiais (busca e filtros), lista `MAT` do que se baixa e o "Levar para outro aparelho".
- `public/agenda.js`: **datas e escala da série** (`AGENDA`), lista de séries (`SERIES`) e vídeos em outro lugar (`NUVEM`, vazio). A série começou em 02/01/2027. Escala lida da arte enviada pelo Augusto, janeiro e fevereiro; os Arenões (09/01 e 06/02) não têm palavra da série. As palavras seguem a ordem do livro. Depois de `ate`, as palavras aparecem sem data até sair a próxima escala.
- `public/culto.js`: agenda, palavra da semana, kit do sábado (ZIP), página de células, botões de WhatsApp (só no site público) e outras séries.
- **Série nova:** copiar `public/` para outra pasta, trocar `dados.js`, `ideias.js`, `perguntas.js`, artes e materiais; em `agenda.js`, dar um `guarda` próprio e pôr as duas séries em `SERIES`, com `atual: true` só na da pasta. O início passa a mostrar "Outras séries".
- O Augusto **não quis** registro de público, decisões e gravação depois do culto (30/12/2026).
- `public/m/ver/`: cópias leves dos vídeos, só para o botão Assistir do site.
- `public/baixar/`: livro (104 páginas), estudo em PDF, slides e folha da célula de cada palavra. `videos/` e `fundos/` ficam **fora do git** (cerca de 230 MB); depois de publicado, o próprio site guarda as cópias.
- `montar_site.py VIDEOS SAIDA URL [--partes] [--completo]`: monta a pasta da hospedagem, sem os vídeos que estão em `NUVEM` (`--completo` inclui todos, para o artefato), e atualiza `arquivos.js` (tamanhos).
- `montar_artefato.py SITE_MONTADO SAIDA`: gera a versão do artefato (artes em pacotes e vídeos em partes, por causa dos limites).
- O artefato aceita no máximo 256 MB: nele o loop e a contagem vão em 720p; no site, em Full HD. Link público do artefato não entrega downloads a quem não tem conta, por isso a área aberta precisa de um site.
- `ferramentas/`: scripts que geraram os PDFs e slides. Usam arquivos da sessão original, servem de referência.
- Netlify grátis: 300 créditos por mês para todos os sites da conta, 20 por GB baixado. Se acabar, todos pausam até virar o mês. Por isso os vídeos são comprimidos.
- O roteiro é privado de cada pessoa: fica no aparelho e, com conta do Claude, na área dela (`data/users/<id>`). O artefato declara `downloads`, `db` e `user`.
- Músicas de artistas são apenas links. Para baixar, só as trilhas feitas para a série.
- **Logo (30/12/2026):** palavra "arena" vetorizada a partir do arquivo enviado pelo Augusto, sempre **branca**, com "JOVEM" espaçado embaixo. Vetor em `public/baixar/logo/Arena_Jovem_Logo.zip`; no cabeçalho do site está embutido como SVG.
- **Títulos:** no site/artefato, uma fonte só (Anton), sem primeira letra diferente. Nas peças da série (artes, vídeos, livro) a primeira letra **gótica fica**, como na arte principal do Augusto (ele confirmou em 30/12/2026).
- Identidade: preto, vermelho e osso, nome Arena Jovem, movimentos Ganhar, Consolidar, Discipular e Enviar.
