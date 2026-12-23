# Brothers Supply — contexto do projeto

> Projeto registrado em 14/11/2026. **Contexto ainda não enviado pelo Augusto.** Preencher assim que chegar.

## Perguntas para completar
1. O que é a Brothers Supply (produto/serviço, segmento) e qual o papel do Augusto?
2. Canais: site, loja (Shopify/Nuvemshop/outro), marketplace, Instagram (@?), WhatsApp?
3. Público e posicionamento; identidade visual (logo, cores, fontes).
4. Fornecedores, estoque, logística.
5. Números atuais (vendas, faturamento, seguidores) e metas.
6. O que precisa de ajuda agora (prioridades) e quais ferramentas/conexões existem (Windsor, Meta Ads, etc.).

## Status
- Pasta e card no Nexus criados; tarefas iniciais: enviar contexto, definir canais e prioridades.

## Reels rebranding (05/12/2026)
- `brothers/reels_rebranding/`: projeto Remotion do Reels do rebranding (Garimpo Uzum → Brothers Supply). Vídeo bruto `IMG_8429.MOV` (HDR, 28 s, Gabriel Uzum + Augusto) fica fora do git; gerar `public/footage.mp4` (SDR, tonemap) e `public/voice.m4a` antes de renderizar.
- Render: `npx remotion render src/index.ts Reel out/reel_bgm.mp4 --concurrency=3` (e `--props={"bgm":false}` para versão sem trilha); depois normalizar o áudio para -14 LUFS.
- Versão 1 (ffmpeg + legenda) aprovada; versão 2 "cinematic" com abertura, reveal no drop da trilha e cartela final.

## Parede de sneakers (08/12/2026)
- Referência: Reels da ascenta.studio ("o futuro dos sites"): parede com prateleiras de LED; o par cresce num pedestal ao tocar.
- Seção pronta: `brothers/tema/sections/brothers-parede-sneakers.liquid` (CSS/JS em `brothers/tema/previa_parede/`). Usa uma coleção (nota pelas tags nota-s/nota-a/nota-b/novo) ou blocos "Par" com foto recortada.
- Loja sem produtos publicados em 08/12 (products.json vazio). Instalar em cópia NÃO publicada do tema; o conector Shopify precisa ser autorizado na loja da Brothers.

## Estoque na Shopify (21/12/2026)
- 46 pares criados na loja Brothers Supply como RASCUNHO, a partir das artes de stories + anúncios da Enjoei (@larsktandmuc).
- Cada produto: título "Modelo · Nº", opção Tamanho, estoque 1 (não vende sem estoque), SKU BS-<id Enjoei>, 5 fotos da Enjoei (4 no AJ1 Low Sky J Orange).
- Preço = o das artes (não o da Enjoei). Descrição com estado, numeração, conservação, kit (caixa nova, cadarço extra, anti crease) e envio.
- Tags: marca, tam-XX, seminovo/novo, conservacao-X-X, nota-s/a/b (≥9,5 S; ≥8,5 A; resto B) — usadas pela Parede de sneakers.
- Dados: `brothers/estoque/produtos.json`, `estoque_artes.csv`, `shopify_import_brothers.csv`.
- Pendente: revisar e publicar; definir peso/frete; montar coleções.

### Coleções por marca e por nota (21/12/2026)
Coleções automáticas criadas e publicadas na Loja virtual:
- Por marca (regra: fornecedor igual a): Nike (25), Adidas (2), New Balance (3), Vans (3), Converse (4), Puma (2), Reebok (2), Vert (3). Mizuno e Timberland ficaram sem coleção (1 par cada).
- Por nota (regra: tag): Nota S `nota-s` (13), Nota A `nota-a` (20), Nota B `nota-b` (13).
- "Novos" (handle `novos-eua`) agora pega a tag `novo`: todo tênis novo, nacional ou importado. Ao cadastrar par novo, use a tag `novo`. A descrição da coleção também mudou: saiu "direto dos EUA".
- "Sneakers" agora pega o tipo Tênis ou Bota: são 46 pares, contando a Timberland. A descrição também mudou para "Todos os tênis e botas da loja: novos e garimpos."

### Produtos no ar e Parede instalada (21/12/2026)
- Os 46 pares estão ACTIVE e publicados na Loja virtual. As coleções Sneakers, Garimpos e Novos também foram publicadas: antes não estavam, e por isso as vitrines apareciam vazias. Roupas, Bonés e Acessórios seguem sem publicar porque estão vazias.
- A Parede foi instalada no tema NÃO publicado "Brothers Supply · parede de sneakers" (id 170570252543), que é uma cópia do tema no ar. Ela fica na home, logo depois da colagem "Good finds", com a coleção Sneakers, 20 pares, 5 por prateleira e o tipo de foto "foto".
- No modo "foto" as caixas passaram a ser verticais (4/5) com object-fit cover, porque as fotos do Enjoei são verticais.
- Pendente: publicar esse tema só com o OK do Augusto.

### Parede com tênis recortados (22/12/2026)
- O Augusto não gostou da Parede com fotos que têm fundo. Por isso os 20 pares foram recortados localmente com rembg (modelo isnet-general-use, sem custo).
- Os PNGs estão em `brothers/estoque/recortes/` e nos Arquivos da Shopify com o nome `bsw-<handle>.png`.
- A seção agora usa 20 blocos "Par", cada um com a imagem recortada, o produto (para nome, preço e link) e a nota. Se o bloco não tiver descrição, ela vem do produto.
- Os pares ficaram maiores: caixa 1/.8, sapato ocupando 96%.
- Tema de prévia: 170570252543. Publicar só com o OK do Augusto.
- Ao vender um par da Parede, trocar o bloco por outro: recortar com `recortar.py` e subir o PNG.

### Ajustes pedidos em 22/12/2026 (tema de prévia 170570252543)
- Parede: saiu da home a pedido do Augusto. O arquivo da seção continua no tema.
- EUA: saiu de todo texto visível (selos, FAQ, rodapé, home, história). Os novos podem ser nacionais. Texto aprovado para a origem: "nunca usados, comprados de lojas e vendedores de confiança, aqui no Brasil e lá fora". O handle da coleção continua `novos-eua`; trocar quebraria o tema no ar.
- Nota: o tema lia só o metacampo custom.estado. Agora usa também as tags nota-s/a/b.
  - No card aparece o selo colorido "Seminovo · Nota X" (S vermelho, A azul, B cinza).
  - Na página do produto aparece o quadro da nota.
  - "Últimas unidades" virou "Par único" quando o estoque é 1.
- "Passaporte" = Ficha do Achado na página do produto: escondida (show_ficha false). O cartão de embarque do carrinho ficou como estava.
- Copy: o humanizer não estava instalado; a revisão foi feita à mão.
  - Saíram "mesma essência, novos horizontes", "curadoria dos EUA", "com história, qualidade e preço justo" e "o par que ninguém mais tem".
- Placeholders ainda visíveis, que dependem do Augusto: frete grátis [VALOR], postagem [N] dias, [REGRAS DE TROCA], [FORMAS DE PAGAMENTO], [ANO] na história. O parcelamento foi escondido até ter o número.
- Banners: o Augusto não gostou. Aguardando direção.
- Banners (22/12): duas opções no tema de prévia, no lugar do topo antigo ("mundos" e "hero" ficaram desativados, não apagados).
  - Opção 1, par em destaque: seção bs-banner-par, em templates/index.json, com o Jordan 1 Acclimate.
  - Opção 2, vitrine com 4 achados: seção bs-banner-vitrine, em templates/index.vitrine.json; para ver, abrir a prévia com ?view=vitrine.
  - Escolhido: par em destaque (22/12). A vitrine saiu do tema; a seção bs-banner-vitrine ficou guardada.
- 22/12, ajustes no banner e na ordem da home:
  - O Augusto achou ruim o recorte do Jordan. As fotos de origem são pequenas (cerca de 630 px), escuras e com os dois pés sobrepostos.
  - O banner passou a usar a foto real do par, sem recorte. O campo da imagem recortada ficou vazio, e assim a seção usa a foto principal do produto.
  - "Achados com história" (used) agora vem logo depois do banner.
  - Imagem da web: não foi usada. Ver os motivos na conversa (direitos e o seminovo precisa da foto real).
- 22/12, banner que gira entre pares:
  - O banner do topo alterna entre os pares disponíveis da coleção nota-s: até 6 pares, 6 s em cada um.
  - Para quando o mouse está em cima. Tem setas, barrinhas de progresso e deslizar no celular.
  - Os pares que giram e quantos são se escolhem no editor, na seção "Banner · par em destaque".
- 22/12, lupa:
  - Antes, a lupa aplicava sempre o filtro preto e branco com vermelho do kit, e por isso mudava a cor das fotos de produto.
  - Agora o filtro só entra quando a foto embaixo já usa esse filtro (como a polaroid do "Garimpado à mão").
- 22/12, frete, trocas, Vans e abertura:
  - Frete: não haverá frete grátis; é calculado pelo CEP. Postagem em até 2 dias úteis. Pagamento: cartão de crédito e Pix.
  - Faixa do topo: "Postagem em 2 dias úteis · Frete pelo CEP".
  - FAQ de trocas (texto novo, para o Augusto aprovar):
    - 7 dias de arrependimento (CDC), com valor integral devolvido e frete da devolução por nossa conta.
    - Par único, então não há troca de número: devolve e escolhe outro par ou recebe o dinheiro.
    - O par volta sem uso, com caixa e acessórios. O pedido é feito pela página de contato.
  - Vans Old Skool Pro Hairy Suede: é novo. Tirei a tag nota-s; saiu da coleção Nota S e do banner.
  - Abertura (snippets/intro-box.liquid):
    - Depois que a tampa abre, a foto real do par (cores originais) sobe da caixa como um card e abre na tela inteira. O logo aparece por cima; a abertura dura cerca de 4,3 s.
    - Configuração "Par que sai da caixa" (intro_product); vazia, usa o Puma Suede vermelho.
    - O tênis desenhado ou recortado não aparece mais quando há foto.
- 22/12, correção: a foto da abertura usava a classe `.reveal`, que o tema já usa na animação de rolagem (theme.js). O estilo vazava para o banner e para outras seções e recortava as fotos. A classe agora se chama `.intro-rev`. Atenção ao criar classes novas: conferir antes se o nome já existe no tema.
- 22/12: para rever a abertura, basta colocar `?abertura=1` no fim do endereço da página inicial. Isso ignora o "já viu" do navegador e a opção de reduzir animações.
- 22/12, abertura nova (snippets/intro-door.liquid):
  - Uma porta de aço de loja de rua, com "BROTHERS" em vermelho e "SUPPLY" em branco grafitados (fonte Permanent Marker), estrela da marca e "Good finds · Better stories".
  - Sequência: a luz do poste pisca, o cadeado cai, a porta sobe com um tranco e a loja aparece. Dura cerca de 3 s.
  - A caixa de tênis antiga continua no tema, como a opção "caixa" em Configurações > Experiência > Tipo de abertura.
  - Quadros do teste: brothers/abertura_porta_quadros.jpg.
- 23/12: abertura desligada a pedido do Augusto (enable_intro = false). O site abre direto. A porta e a caixa continuam guardadas no tema e voltam marcando a opção em Configurações > Experiência.
- 23/12: o tema "Brothers Supply · parede de sneakers" (170570252543) foi publicado com o ok do Augusto e agora é o tema ao vivo. O anterior, "abertura com tênis real" (168442691839), ficou guardado sem publicar, para voltar se precisar.
- 23/12, Instagram: 46 carrosséis em brothers/instagram/, uma pasta por par.
  - Cada pasta tem: capa com nome, número e selo da nota ou NOVO (sem preço, a pedido do Augusto), as fotos reais, um slide final "link na bio" e legenda.txt.
  - Todas as legendas juntas estão em instagram/LEGENDAS.md.
  - Ordem: novos, nota S, nota A e nota B, do mais caro ao mais barato.
  - Formato 1080x1350 (4:5). As fotos de origem têm 675 px de largura, então foram ampliadas.
  - O zip para baixar não entra no git (brothers/instagram_46_carrosseis.zip).
  - Nada foi postado. Postagem pelo Windsor só com confirmação específica do Augusto.
- 23/12, destaques do Instagram em brothers/instagram_destaques/ (1080x1920):
  - Capas: escudo com check (Autenticidade), lupa com S (Avaliação) e monograma BS (Os Brothers).
  - Dois stories para cada destaque. Os textos vêm do site.
  - Frase nova, para o Augusto aprovar: "chama no direct que a gente manda mais fotos".
