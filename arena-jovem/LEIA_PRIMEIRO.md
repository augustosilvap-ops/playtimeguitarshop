# Arena Jovem: preparo da palavra (série "Uma Geração com Propósito")

Ferramenta para **quem vai pregar** as 18 palavras. Sem jogo, pontos ou ranking: o Augusto pediu para tirar (30/12/2026).
Vive como artefato do Claude: https://claude.ai/artifact/E5d7G1GkXD6fGL2o51XwkU

- `public/dados.js`: conteúdo da série (texto, pontos, contexto, palavras originais, dinâmica, músicas, vídeos, artes).
- `public/ideias.js`: abertura, ilustração e aplicação por ponto, cuidado ao pregar, apelo e oração. Pode editar à mão.
- `public/perguntas.js`: perguntas sobre o texto, com resposta.
- `public/app.js`: navegação, dados do pregador, abas Estudar, Ideias, Dinâmica, Música e vídeo, Artes e o Kit do culto.
- `public/roteiro.js`: montar o roteiro, ensaiar, pregar pelo celular, telão e Word.
- `montar_artefato.py PASTA`: gera a versão que vai para o artefato (artes em pacotes, por causa do limite de arquivos).
- O roteiro é privado de cada pessoa: fica no aparelho e, com conta do Claude, na área dela (`data/users/<id>`). O artefato declara `downloads`, `db` e `user`.
- Músicas de artistas são apenas links. Para baixar, só as trilhas feitas para a série.
- Identidade: preto, vermelho e osso, nome Arena Jovem, movimentos Ganhar, Consolidar, Discipular e Enviar.
