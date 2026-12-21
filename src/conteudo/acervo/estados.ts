// Mapa emocional de O Subsolo: os estados e o modo como um leva ao outro.
// As definições são uma leitura feita para o site, não citações.

export const estados = {
  solidao: {
    nome: 'Solidão',
    definicao: 'Estar separado dos outros, por abandono, por escolha ou por não saber como chegar até eles.',
  },
  angustia: {
    nome: 'Angústia',
    definicao: 'Um aperto sem objeto claro: a consciência gira sobre si mesma e não encontra descanso.',
  },
  culpa: {
    nome: 'Culpa',
    definicao: 'O peso do que se fez, ou do que se deixou de fazer, e a necessidade de responder por isso.',
  },
  vergonha: {
    nome: 'Vergonha',
    definicao: 'O medo de ser visto como se é, ou a dor de já ter sido.',
  },
  orgulho: {
    nome: 'Orgulho',
    definicao: 'A recusa de se curvar, que protege a dignidade e também impede o encontro.',
  },
  ressentimento: {
    nome: 'Ressentimento',
    definicao: 'A ofensa guardada e revivida até virar uma forma de existir.',
  },
  obsessao: {
    nome: 'Obsessão',
    definicao: 'Uma ideia, um desejo ou uma pessoa que ocupa todo o espaço interior.',
  },
  amor: {
    nome: 'Amor',
    definicao: 'A abertura ao outro, com o que nela existe de entrega, de medo e de posse.',
  },
  desilusao: {
    nome: 'Desilusão',
    definicao: 'A queda do que se imaginava sobre a vida, sobre alguém ou sobre si.',
  },
  desesperanca: {
    nome: 'Desesperança',
    definicao: 'A sensação de que nada mudará e de que já não há saída.',
  },
  fe: {
    nome: 'Fé',
    definicao: 'A confiança em algo maior, quase sempre atravessada pela dúvida.',
  },
  inquietacao: {
    nome: 'Inquietação existencial',
    definicao: 'As perguntas sobre o sentido, a liberdade e o que significa estar vivo.',
  },
} as const

export type EstadoId = keyof typeof estados

type Ligacao = { entre: [EstadoId, EstadoId]; forca: 1 | 2 | 3; porque: string }

/** Ligações entre estados. Valem nos dois sentidos. Força 3 é a mais próxima. */
export const ligacoes: Ligacao[] = [
  { entre: ['solidao', 'orgulho'], forca: 3, porque: 'Quem se julga diferente ou superior se isola, e o isolamento confirma a diferença.' },
  { entre: ['solidao', 'vergonha'], forca: 3, porque: 'Quem teme ser visto se esconde, e escondido fica só.' },
  { entre: ['solidao', 'amor'], forca: 2, porque: 'A solidão pode ser o desejo de amar sem ter a quem, ou sem saber como.' },
  { entre: ['solidao', 'desesperanca'], forca: 2, porque: 'O isolamento longo acaba parecendo definitivo.' },
  { entre: ['angustia', 'inquietacao'], forca: 3, porque: 'O aperto sem nome costuma ser uma pergunta que ainda não foi formulada.' },
  { entre: ['angustia', 'culpa'], forca: 2, porque: 'O que não foi confessado retorna como inquietude.' },
  { entre: ['angustia', 'obsessao'], forca: 2, porque: 'A mente que não descansa se fixa em um ponto.' },
  { entre: ['angustia', 'desesperanca'], forca: 2, porque: 'Quando não se vê alívio, o aperto vira falta de saída.' },
  { entre: ['culpa', 'vergonha'], forca: 3, porque: 'Uma olha para o ato, a outra para quem o cometeu; raramente andam separadas.' },
  { entre: ['culpa', 'fe'], forca: 2, porque: 'A culpa procura perdão, e procurar perdão já é uma forma de crer.' },
  { entre: ['culpa', 'amor'], forca: 1, porque: 'Ferimos sobretudo quem amamos.' },
  { entre: ['vergonha', 'orgulho'], forca: 3, porque: 'O orgulho é, muitas vezes, a armadura de quem se sente humilhado.' },
  { entre: ['vergonha', 'ressentimento'], forca: 2, porque: 'A humilhação não respondida se transforma em rancor.' },
  { entre: ['orgulho', 'ressentimento'], forca: 3, porque: 'Só o orgulho ferido guarda a ofensa por tanto tempo.' },
  { entre: ['orgulho', 'amor'], forca: 1, porque: 'Amar exige ceder, e o orgulho transforma o amor em disputa.' },
  { entre: ['ressentimento', 'obsessao'], forca: 2, porque: 'A ofensa repetida em pensamento se torna ideia fixa.' },
  { entre: ['ressentimento', 'desilusao'], forca: 1, porque: 'Quem esperou muito e não recebeu tende a cobrar.' },
  { entre: ['obsessao', 'amor'], forca: 2, porque: 'A paixão pode deixar de ver o outro e enxergar apenas a própria necessidade.' },
  { entre: ['amor', 'desilusao'], forca: 2, porque: 'Quem ama também inventa, e um dia encontra a pessoa real.' },
  { entre: ['amor', 'fe'], forca: 2, porque: 'Amar alguém concreto pode ser o caminho para acreditar.' },
  { entre: ['desilusao', 'desesperanca'], forca: 3, porque: 'Quando cai uma esperança grande, as outras parecem cair com ela.' },
  { entre: ['desilusao', 'inquietacao'], forca: 2, porque: 'Perdida a resposta antiga, a pergunta volta.' },
  { entre: ['desesperanca', 'fe'], forca: 1, porque: 'São opostas e vizinhas: a fé costuma ser posta à prova na falta de saída.' },
  { entre: ['fe', 'inquietacao'], forca: 3, porque: 'A dúvida e a fé nascem da mesma pergunta.' },
]
