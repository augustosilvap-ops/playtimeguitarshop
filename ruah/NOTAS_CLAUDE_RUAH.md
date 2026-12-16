# RUAH — notas de trabalho do Claude

> Movido do CLAUDE.md em 03/12/2026 (texto original, sem cortes). O CLAUDE.md agora é só um índice; leia este arquivo antes de qualquer tarefa deste projeto.

- Artes RUAH (APROVADO o pedido 14/11): estampa em close no fundo com opacidade baixa + palavra gigante em negrito (Cinzel 900) passando por trás do modelo, parte das letras na frente dos ombros; modelo recortado das fotos oficiais (rembg, `ruah/src/recortes/`); camiseta preta em fundo bone, clara em fundo preto. Base: `ruah/src/posts_ruah_v2.html`. Nunca cobrir a estampa.

- Nova direção RUAH (15/11, pedido do Augusto): MISTURAR editorial de revista com urbano/streetwear. 4 modelos em teste em `ruah/src/posts_ruah_v3.html` → `ruah/entregas/testes/v3_editorial_street/` (T1 capa de revista, T2 lambe-lambe no concreto, T3 página de revista, T4 ficha técnica street — só afirmações aprovadas). Usar as fotos oficiais existentes; Augusto vai mandar fotos novas depois. Mais 4 modelos inspirados em marcas de streetwear (`ruah/src/posts_ruah_v4.html` → `ruah/entregas/testes/v4_streetwear/`: N1 minimal monocromático, N2 arquivo de filme, N3 padrão de logo, N4 flyer xerox) e comparativos anterior × nova em `ruah/entregas/testes/comparativo_*.jpg`. Efeitos (xerox, filtros) nunca podem apagar ou deformar a estampa.

## Estrutura
- `ruah/conteudo/PLANO_CONTEUDO_RUAH.md` — plano de conteúdo da RUAH (16/11): 1 post/dia + stories, 4 pilares (Peça, Mensagem, Movimento, Bastidor), semana-modelo, o que o Claude faz × o que o Augusto grava, 14 dias (17–30/11) e decisões pendentes (visual, sessão de fotos). DECIDIDO 16/11: SEM combo "Leve 2" e SEM comunicação de Black Friday na RUAH (nenhum post, story, oferta ou desconto sobre a data).
- `ruah/founders/` — ÁREA DE MEMBROS DOS FOUNDERS (16/11, pedido do Augusto "área completa"): recomendação = página exclusiva DENTRO da loja Shopify (login da loja; Flow marca cada Founder com a tag "founder" + número), subir sempre como tema NÃO publicado com prévia. Protótipo visual `prototipo_area_founders.html` + `previa_desktop.png`/`previa_celular.png`. Seções: boas-vindas com nome, carteirinha digital (Nº, nome, desde), devocional semanal (versículo, reflexão, desafio, áudio), próximo drop com contagem e senha 48h antes, bastidores, pedido de oração (sigiloso), encontros, grupo do WhatsApp. v1 = "ficou legal, mas não é o que eu penso — precisa comunicar o MOVEMENT com ações práticas" → v2 `prototipo_movimento.html` (prévias `previa_movimento_*.png`): centro = movimento ("Não apenas falar. Amar na prática."): próxima ação com inscrição e vagas, impacto (contadores — números de exemplo até dados reais), missões práticas da semana com check-in e mural, diário de ações (vazio até a 1ª ação real dos Founders; impacto começa em 00). A AÇÃO DA DONA VERA NÃO É DA RUAH (Augusto, 16/11) — nunca usar em material da marca, kit para levar o movimento ao bairro (passo a passo, checklist, arte, termo de imagem, registrar ação), jornada com carteirinha + selos, Palavra que move (1 João 3:18), apoio (tinta, ferramentas, oferta), acesso antecipado ao drop. Aguardando aprovação.
- `ruah/` — pacote da marca (logos, fontes, fotos de produto, conteúdo, vídeos, textos, scripts).
  - `ruah/scripts/` usa caminhos da sessão antiga; ajuste `SP` e os caminhos de fontes/logos antes de rodar.

## Atualizações de 26/11 a 03/12
- Versículo por dentro: **cada estampa tem um versículo diferente** (não citar 1 Coríntios 6:19 como de todas).
- Custo real por peça: R$ 51,05 (42,28 + DTF 8,77). Varejo R$ 149,90. Estudo: `ruah/entregas/atacado/ESTUDO_PRECO_2026-11-29.md`.
- Catálogo para lojistas: `ruah/src/atacado/gerar_catalogo.py` → `ruah/entregas/atacado/RUAH_catalogo_atacado.pdf`.
  - Faixas: 84,90 / 79,90 / 74,90.
  - Preço mínimo de revenda: 149,90.
  - Promoções seguem o calendário da marca.
  - 1º pedido pago integral; a partir do 2º, 50% + 50%.
- Campanha de Natal "Na Contramão": `ruah/conteudo/CAMPANHA_NATAL_CONTRAMAO.md`. R$ 119,90, sem data (lança junto com 2 influenciadores). Artes em `ruah/entregas/natal_contramao/`.
- Vídeos:
  - Linha do tempo das camisetas v2: `ruah/src/reels/linha_do_tempo_v2.py`. O bruto vem espelhado → hflip.
  - 1.000 seguidores v2 (filmagem real em câmera lenta): `ruah/src/reels/mil_filme.py`. A v1 em motion foi REPROVADA ("cara de motion barato"); preferir filmagem real com cor de cinema.
- Brutos de vídeo ficam fora do git (Drive do Augusto). Já baixados nesta máquina: `/home/user/ruah_brutos`, `/home/user/brutos_camisas`.

## 16/12/2026 — Raio-X do site (ProfitizeBuild) e correções de SEO
- Raio-X de useruah.com: nota 97 (SEO 95, Pixel 100, Privacidade 98; celular não mediu por timeout). Pontos: sem H1 na home, sem JSON-LD na home, sem CNPJ no rodapé.
- Tema NÃO publicado **"RUAH — SEO Raio-X (prévia)"** (id 192239010072), cópia do tema no ar "RUAH — Animações e compra (prévia)":
  - `sections/x-desfile.liquid`: o sobretítulo ("RUAH · Drop 001") virou o `<h1>` da home, com o mesmo visual.
  - `snippets/ld-org.liquid` (só na home): JSON-LD Organization + WebSite com dados das configurações.
  - `snippets/f-id.liquid`: linha de identificação no rodapé (razão social, CNPJ/CPF, cidade, e-mail, WhatsApp). Configurações novas em "Avisos e rodapé": `legal_name`, `legal_doc`, `legal_city`, `legal_email`.
- PENDENTE: Augusto informar razão social e CNPJ (ou CPF) e publicar o tema.
- Visto de passagem: o `layout/theme.liquid` (no tema ao vivo também) ainda tem o script da barra "Faltam R$ … para o frete grátis" (G=250), que contraria a decisão de 08/12.
- 16/12 (pedido do Augusto): **paleta clara** no mesmo tema de prévia "RUAH — SEO Raio-X (prévia)". Fundo branco, texto preto, o resto em grafite neutro (sem bege, marrom ou taupe).
  - Os tons quentes de CSS e seções viraram cinza neutro de mesmo brilho. `assets/ruah-claro.css` (carregado por último) troca as variáveis: o corpo do site fica claro, `.dk` fica preto puro e `.light` fica branco.
  - Ficam brancos: cabeçalho (com `logo-preto.png` via `R.img.logoDark`), menu, barra inferior do celular e faixa de valores. Ficam pretos: barra de avisos, manifesto, chamada final, faixa "We carry the spirit" e rodapé.
  - Vitrine da home: fundos por peça em #FFFFFF e fotos trocadas pelos recortes PNG sem fundo do desfile (acabou o retângulo branco). Desfile: bone → #FFFFFF, preto → #0A0A0A (peça clara continua em fundo preto).
  - As fotos de produto têm fundo bege da própria foto (não alterado).
- Ainda aparece "FRETE GRÁTIS a partir de R$ 250" no selo da página do produto (contraria 08/12).
- 16/12: selo "FRETE GRÁTIS a partir de R$ 250" da página do produto trocado por "ENVIO · todo o Brasil", e o script da barra de frete grátis da sacola foi removido do `layout/theme.liquid`.
- 16/12: **o Augusto pediu para publicar.** "RUAH — SEO Raio-X (prévia)" (id 192239010072) é o **tema no ar**. O tema anterior, "RUAH — Animações e compra (prévia)" (id 191794446616), continua na biblioteca, sem publicar, para voltar se precisar.
- Pendente: razão social e CNPJ no rodapé (Configurações do tema › Avisos e rodapé); rodar o Raio-X de novo.
