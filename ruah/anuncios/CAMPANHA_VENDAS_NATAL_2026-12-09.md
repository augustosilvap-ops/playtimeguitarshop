# RUAH · Campanha de vendas "Natal na Contramão" (criada em 09/12/2026, PAUSADA)

Aprovação do Augusto em 09/12: pixel ok ("Sim") e orçamento de R$ 30/dia por 7 dias ("Sim").

## Estrutura
- **Conta:** BM - 01 - RUAH (2605987693207765).
- **Página:** 1368974229639597.
- **Instagram:** @ruahwear_ (17841452465952355).
- **Pixel:** 1470325605029588, com a API de Conversões ativa.
- **Campanha:** 120250418574960301, "RUAH · Vendas · Natal na Contramão", objetivo **Vendas**.
- **Conjunto:** 120250418578130301, "Brasil 18-35 · Advantage+ · Instagram".
  - R$ 30/dia, até 16/12 às 23h59.
  - Otimiza para **Compra** (pixel).
  - Público: Brasil, faixa preferida 18–35, Advantage+.
  - Posicionamentos: feed, stories, Reels e Explorar do Instagram.

## Anúncios (os 3 pausados)
| ID | Criativo | Destino |
|---|---|---|
| 120250418620260301 | **A · Vídeo de bastidor 9:16** (21 s, filmagem real; fonte `ruah/src/reels/venda_filme.py`) | Coleção |
| 120250418623370301 | **B · Carrossel com as 4 peças** (fotos oficiais de costas, cada cartão com o nome e R$ 119,90) | Página de cada peça |
| 120250418625520301 | **C · Carrossel Natal na Contramão** (as 4 artes da campanha) | Coleção |

- **Criativos hospedados em:** https://nexusautomatic.vercel.app/ig/ruah/ads/ (`nexus-site/public/ig/ruah/ads/`).
- **Conta de lucro:** a R$ 119,90, o lucro por peça é R$ 68,85. O anúncio se paga enquanto o custo por compra ficar abaixo de ~R$ 60.

## Regra de acompanhamento
- **Revisar a cada 48 h.**
  - Pausar o criativo que gastar R$ 30 sem nenhuma adição ao carrinho.
  - Pausar a campanha se o custo por compra passar de R$ 60 depois de R$ 120 gastos.
- **Na loja, o preço "de" está vazio:** compare_at = 0, então o site não mostra o "de R$ 149,90" que aparece no carrossel C. Sugestão: preencher o preço comparativo com R$ 149,90 na Shopify.

## v2 dos criativos (09/12, depois do "certeza que são os melhores?")
A crítica da v1: gancho fraco no 1º segundo, preço só no fim, legenda pequena, ninguém mostrando a peça e o carrossel do Natal com muito texto.

Criados (pausados) no mesmo conjunto:
| ID | Criativo |
|---|---|
| 120250419700280301 | **D · Fundador mostrando a coleção** (22 s, voz do Augusto, IMG_2863 desespelhado; preço na tela o tempo todo) |
| 120250419700830301 | **E · Rápido 12 s** (estampa inteira no 1º segundo, cortes rápidos, preço fixo) |
| 120250419701090301 | **F · Carrossel de estáticos com preço** (foto oficial + faixa com nome, de/por e COMPRAR) |

- **Fontes:** `ruah/src/reels/ad_video.py` (roteiros 'fundador' e 'rapido'), `ad_overlay.html` e `ad_estatico.html`.
- **Ativar só D, E e F.** Os anúncios A, B e C (v1) ficam pausados.
- **Pendente na loja:** preencher o preço comparativo de R$ 149,90, para o site mostrar o "de/por" que aparece nos anúncios.
