// Perguntas sobre o texto de cada palavra: [pergunta, resposta, explicação].
const PERG = {
1: [
  ["Quem recebeu o chamado de Deus em Jeremias 1:4-8?","Jeremias","É o próprio Jeremias quem conta o seu chamado."],
  ["Quando Deus disse que já conhecia Jeremias?","Antes de formá-lo no ventre","Jr 1:5: Deus o conhecia antes de formá-lo no ventre."],
  ["Qual foi a desculpa de Jeremias?","Que não sabia falar e era muito jovem","Jr 1:6. Moisés usou uma desculpa parecida em Êxodo 4."],
  ["O que Deus prometeu quando Jeremias teve medo?","Eu estou com você","Jr 1:8: a resposta ao medo é a presença de Deus."],
  ["Jeremias foi separado para ser profeta de quem?","Das nações","Jr 1:5: o propósito dele alcançava outras pessoas."],
  ["“Yadá”, a palavra hebraica de Jr 1:5, quer dizer…","Conhecer de perto","Não é só saber que existe. É relacionamento."]
],
2: [
  ["Para quem Jesus contou essa parábola?","Para quem reclamava que ele recebia pecadores","Lc 15:1-2: fariseus e escribas reclamavam."],
  ["O que o filho mais novo pediu ao pai?","A sua parte da herança","Lc 15:12. Com o pai vivo, era uma grave desonra."],
  ["Qual trabalho ele arrumou quando ficou sem nada?","Cuidar de porcos","Lc 15:15. Para um judeu, era o fundo do poço."],
  ["O que o pai fez quando viu o filho ainda longe?","Correu e o abraçou","Lc 15:20: ele correu primeiro."],
  ["O que o pai mandou colocar no filho?","A melhor roupa, anel e sandálias","Lc 15:22: ele voltou como filho, não como empregado."],
  ["Essa é a terceira parábola de Lucas 15. Quais são as outras duas?","A ovelha e a moeda perdidas","As três falam de algo perdido que foi encontrado."]
],
3: [
  ["Onde Jesus encontrou a mulher samaritana?","No poço de Jacó","Está em João 4:6."],
  ["Por que essa conversa era tão inesperada?","Judeus e samaritanos não se davam","Jo 4:9: Jesus atravessou a barreira."],
  ["O que Jesus ofereceu a ela?","Água viva","Está em João 4:10."],
  ["O que ela deixou para trás ao correr para a cidade?","O cântaro","Jo 4:28: ela saiu com pressa de contar."],
  ["Quantos maridos ela tinha tido?","Cinco","Jo 4:18. O texto não conta o motivo, então não vale acusar."],
  ["O que aconteceu por causa do testemunho dela?","Muitos samaritanos creram","Está em João 4:39."]
],
4: [
  ["O que Jesus manda tomar em Lucas 9:23?","A cruz","Quem quer seguir toma a sua cruz."],
  ["Com que frequência?","Cada dia","“Cada dia” é um detalhe que Lucas registra."],
  ["O que significa negar a si mesmo?","Tirar o ego do centro","É mudar quem está no comando."],
  ["Segundo Jesus, quem perde a vida por causa dele…","A salva","Está em Lucas 9:24."],
  ["De que não adianta ganhar o mundo inteiro?","Se a pessoa se perder","Está em Lucas 9:25."],
  ["Para quem ouvia Jesus, o que a cruz lembrava?","Execução pública dos romanos","Era pena de morte, pública e vergonhosa."]
],
5: [
  ["Segundo Romanos 5:8, quando Cristo morreu por nós?","Quando ainda éramos pecadores","O amor veio primeiro."],
  ["O que a morte de Jesus demonstra?","O amor de Deus por nós","Está em Romanos 5:8."],
  ["O que é ser reconciliado com Deus?","Passar de inimigo a amigo","É o sentido do verbo grego katallásso."],
  ["Quem escreveu a carta aos Romanos?","Paulo","Está em Romanos 1:1."],
  ["Quem foi reconciliado recebe qual tarefa?","Anunciar a reconciliação","Está em 2 Coríntios 5:18-20."]
],
6: [
  ["Complete com Josué: “Eu e a minha casa…”","Serviremos ao Senhor","Está em Josué 24:15."],
  ["Onde Josué reuniu o povo?","Em Siquém","Está em Josué 24:1."],
  ["O que Josué fez antes de pedir a decisão?","Relembrou o que Deus fez","Js 24:2-13: a escolha é resposta à graça."],
  ["O que o povo precisava jogar fora?","Os outros deuses","Está em Josué 24:14."],
  ["Josué disse para escolher quando?","Hoje","Está em Josué 24:15."],
  ["O verbo hebraico “bachár” quer dizer…","Escolher","É o verbo da decisão em Js 24:15."]
],
7: [
  ["Quantas vezes Jesus perguntou se Pedro o amava?","Três","Está em João 21:15-17."],
  ["Quantas vezes Pedro tinha negado Jesus?","Três","Três negações, três perguntas."],
  ["O que Jesus pediu a Pedro depois de cada resposta?","Que cuidasse das ovelhas dele","Amar Jesus aparece no cuidado com pessoas."],
  ["De quem são as ovelhas?","De Jesus","Ele diz “minhas ovelhas”."],
  ["O que havia aceso na praia nessa cena?","Brasas","Jo 21:9. Também havia brasas quando Pedro negou (18:18)."],
  ["Ganhar uma vida é o começo. O que vem depois?","Cuidar dela","É o centro da fase Consolidar."]
],
8: [
  ["Na parábola, o que é a semente?","A palavra do Reino","Está em Mateus 13:19."],
  ["Por que a planta do solo pedregoso secou?","Não tinha raiz","Está em Mateus 13:6."],
  ["O que sufoca a semente entre os espinhos?","As preocupações e a ilusão das riquezas","Está em Mateus 13:22."],
  ["O que aconteceu com a semente à beira do caminho?","As aves comeram","Está em Mateus 13:4."],
  ["Quantos tipos de solo aparecem?","Quatro","Caminho, pedras, espinhos e boa terra."],
  ["De onde Jesus ensinou essa parábola?","De um barco","Mt 13:2: a multidão ficou na praia."]
],
9: [
  ["Como devemos restaurar quem caiu?","Com mansidão","Está em Gálatas 6:1."],
  ["Ao ajudar alguém, com o que precisamos ter cuidado?","Para não sermos tentados também","Está em Gálatas 6:1."],
  ["O que devemos levar uns dos outros?","As cargas","Está em Gálatas 6:2."],
  ["Fazendo isso, cumprimos o quê?","A lei de Cristo","Está em Gálatas 6:2."],
  ["“Katartízo”, restaurar, também era usado para…","Consertar redes de pesca","Em Mt 4:21, os irmãos consertavam as redes."],
  ["Quando alguém cai, a primeira reação deve ser…","Responsabilidade","É o primeiro ponto da palavra."]
],
10: [
  ["Paulo comparou seu cuidado ao de quem, em 1Ts 2:7?","De uma mãe que cuida dos filhos","Cuidado com carinho."],
  ["E em 1Ts 2:11, a quem ele se comparou?","A um pai","Ele cuidava como mãe e orientava como pai."],
  ["Além do Evangelho, o que Paulo repartiu com eles?","A própria vida","Está em 1 Tessalonicenses 2:8."],
  ["Por que Paulo trabalhava noite e dia?","Para não ser pesado a ninguém","Está em 1 Tessalonicenses 2:9."],
  ["Tessalonicenses foi escrita para a igreja de…","Tessalônica","Paulo saiu de lá às pressas (At 17:1-10)."]
],
11: [
  ["O que Pedro e André estavam fazendo quando Jesus os chamou?","Lançando a rede ao mar","Está em Mateus 4:18."],
  ["O que Jesus disse que faria deles?","Pescadores de gente","Está em Mateus 4:19."],
  ["Quando eles largaram as redes?","Imediatamente","Está em Mateus 4:20."],
  ["Quem era o pai de Tiago e João?","Zebedeu","Está em Mateus 4:21."],
  ["Onde aconteceu esse chamado?","À beira do mar da Galileia","Está em Mateus 4:18."],
  ["Qual é a diferença entre admirar e seguir?","Seguir muda o meu caminho","É o primeiro ponto da palavra."]
],
12: [
  ["Segundo Lucas 6:40, o discípulo bem preparado será como quem?","O seu mestre","Está em Lucas 6:40."],
  ["Qual comparação vem logo antes, em Lucas 6:39?","Um cego guiando outro cego","Quem conduz precisa enxergar."],
  ["E logo depois, qual imagem Jesus usa?","O cisco e a viga no olho","Lc 6:41-42: cuide primeiro da sua visão."],
  ["“Mathetés”, discípulo em grego, vem de qual verbo?","Aprender","Discípulo é aprendiz."],
  ["Qual é o alvo do discipulado?","Formar o caráter de Cristo","É a verdade central desta fase."]
],
13: [
  ["Quem escreveu 2 Timóteo?","Paulo","Está em 2 Timóteo 1:1."],
  ["Onde Paulo estava quando escreveu?","Preso","2Tm 1:8 e 2:9."],
  ["Quais mulheres transmitiram a fé a Timóteo?","Loide e Eunice","2Tm 1:5: avó e mãe."],
  ["Quantas gerações aparecem em 2 Timóteo 2:2?","Quatro","Paulo, Timóteo, pessoas fiéis e outros."],
  ["A quem Timóteo devia confiar o que aprendeu?","A pessoas fiéis","Está em 2 Timóteo 2:2."],
  ["Em que Timóteo devia se fortalecer?","Na graça que há em Cristo Jesus","2Tm 2:1: a fonte vem antes da tarefa."]
],
14: [
  ["Para que Jesus deu líderes à Igreja, segundo Efésios 4:12?","Para preparar os santos","Preparar outros para servir."],
  ["Paulo compara a Igreja a quê em Efésios 4:16?","Um corpo","Cada parte faz a sua função."],
  ["Quem é a cabeça desse corpo?","Cristo","Está em Efésios 4:15."],
  ["Quando o corpo cresce?","Quando cada parte faz a sua função","Está em Efésios 4:16."],
  ["Imaturo é quem é levado por…","Todo vento de doutrina","Está em Efésios 4:14."]
],
15: [
  ["O que Deus mandou Abrão deixar?","Sua terra, seus parentes e a casa do pai","Está em Gênesis 12:1."],
  ["Para onde Abrão deveria ir?","Para a terra que Deus mostraria","Ele saiu sem receber o mapa."],
  ["Quem seria abençoado por meio de Abrão?","Todas as famílias da terra","Está em Gênesis 12:3."],
  ["Quantos anos Abrão tinha quando saiu?","75","Está em Gênesis 12:4."],
  ["Além de receber a bênção, Abrão deveria…","Ser uma bênção","Está em Gênesis 12:2."],
  ["Que história vem logo antes, em Gênesis 11?","A torre de Babel","Lá queriam fazer o próprio nome. Aqui Deus engrandece o nome."]
],
16: [
  ["Por que os discípulos estavam a portas trancadas?","Por medo","Está em João 20:19."],
  ["Qual foi a primeira coisa que Jesus disse?","Paz seja com vocês","Jo 20:19: paz antes de cobrança."],
  ["O que Jesus mostrou a eles?","As mãos e o lado","Está em João 20:20."],
  ["Complete: “Assim como o Pai me enviou…”","Eu também envio vocês","Está em João 20:21."],
  ["O que Jesus fez antes de dizer “Recebam o Espírito Santo”?","Soprou sobre eles","Está em João 20:22."],
  ["“Apostéllo”, enviar, deu origem a qual palavra?","Apóstolo","Apóstolo é quem é enviado com uma missão."]
],
17: [
  ["O que Jesus sentiu ao ver as multidões?","Compaixão","Está em Mateus 9:36."],
  ["Com o que as multidões pareciam?","Ovelhas sem pastor","Está em Mateus 9:36."],
  ["Complete: “A seara é grande, mas…”","Os trabalhadores são poucos","Está em Mateus 9:37."],
  ["O que Jesus mandou os discípulos fazerem primeiro?","Pedir trabalhadores ao Senhor da seara","Está em Mateus 9:38."],
  ["O que acontece logo no capítulo seguinte?","Os próprios discípulos são enviados","Mt 10: quem orou virou parte da resposta."],
  ["Seara é o mesmo que…","Colheita","Do grego therismós."]
],
18: [
  ["O que Paulo disse no fim da vida, em 2 Timóteo 4:7?","Combati, completei a corrida, guardei a fé","Ele fala de fidelidade, não de números."],
  ["Como Paulo chama Timóteo em 2 Timóteo 2:1?","Filho","Há carinho de família no discipulado."],
  ["Qual é a ordem dos quatro movimentos da série?","Ganhar, consolidar, discipular, enviar","Cada etapa prepara a próxima."],
  ["Complete a declaração: “Fui alcançado para…”","Alcançar","Fui cuidado para cuidar, discipulado para discipular, enviado para enviar."],
  ["Qual é o texto-chave da série?","1 Timóteo 4:12","Ninguém despreze a tua mocidade."],
  ["Como termina a declaração da série?","A visão não termina em mim!","É a frase de encerramento da série."]
]
};
