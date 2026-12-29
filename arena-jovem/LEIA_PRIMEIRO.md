# Arena Jovem: app da série "Uma Geração com Propósito"

Site para a galera (jornada, quiz, missões, selos) e para a liderança (montar a palavra, apresentar, quiz ao vivo, artes e trilhas).

- `public/`: site, sem etapa de build. `app.js` (jornada, palavra, quiz individual, artes), `aovivo.js` (jogo por equipes e ranking), `roteiro.js` (montar, telão, púlpito).
- `public/dados.js` e `public/quiz.js`: conteúdo gerado do material da série. As perguntas têm origem em `quiz.py`. Ao mudar uma pergunta, mude também em `public/quiz.js` e `netlify/functions/quiz.json`.
- `netlify/functions/`: jogo ao vivo. `sala.mjs` tem as regras, `api.mjs` liga ao Netlify Blobs.
- A variável `ARENA_PIN` (senha da liderança) fica só no painel da hospedagem, nunca no código.
- Testar: `npm i && npm test`. Ver no computador: `ARENA_PIN=teste node servidor.mjs 8099`.
- Apelidos dos jogadores são apagados no fim de cada jogo. O progresso individual fica só no aparelho.
- Músicas de artistas são apenas links. Para baixar, só as trilhas feitas para a série.
- Identidade: preto, vermelho e osso, nome Arena Jovem, movimentos Ganhar, Consolidar, Discipular e Enviar.
