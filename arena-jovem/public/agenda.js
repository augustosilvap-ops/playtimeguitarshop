// AGENDA DA SÉRIE: é só aqui que se muda data e escala.
// inicio: sábado da palavra 1, no formato 'AAAA-MM-DD'. As outras 17 seguem semana a semana. Vazio = agenda escondida.
// pula: sábados sem palavra da série (feriado, conferência). datas: troca a data de uma palavra. quem: quem prega (só o primeiro nome, o site é público).
// Exemplo: { inicio: '2027-02-06', hora: '19h', pula: ['2027-02-13'], datas: { 9: '2027-04-17' }, quem: { 1: 'Nome' } }
const AGENDA = { inicio: '', hora: '', pula: [], datas: {}, quem: {} };

// SÉRIES: a primeira com atual: true é a desta pasta. Série nova = cópia da pasta com outro dados.js (passo a passo no LEIA_PRIMEIRO.md).
// Com mais de uma na lista, o início mostra "Outras séries". guarda: nome do lugar onde o preparo fica salvo, diferente em cada série.
const SERIES = [{ nome: 'Uma Geração com Propósito', url: './', atual: true, guarda: 'arena-preparo-v1' }];
const SERIE = SERIES.find(s => s.atual);

// Vídeos grandes que ficam no Google Drive, para não gastar o limite da hospedagem: { arquivo: id no Drive }
const NUVEM = {};
