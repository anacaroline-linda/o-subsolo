import type { Passagem } from '../tipos'

const comum = {
  obra: 'Crime e Castigo',
  voz: 'Raskólnikov',
  traducao: 'Tradução própria, do russo',
  situacao: 'aprovada',
} as const

export const crimeECastigo: Passagem[] = [
  {
    ...comum,
    id: 'crime-01',
    voz: 'Raskólnikov, lembrando as palavras de Marmeládov',
    texto:
      'Lembrou-se, de repente, da pergunta que Marmeládov lhe fizera na véspera: “O senhor compreende, meu caro senhor, compreende o que significa já não ter mais para onde ir? Porque todo homem precisa ter ao menos um lugar aonde possa ir…”',
    original:
      '«Понимаете ли, понимаете ли вы, милостивый государь, что значит, когда уже некуда больше идти? — вдруг припомнился ему вчерашний вопрос Мармеладова, — ибо надо, чтобы всякому человеку хоть куда-нибудь можно было пойти…»',
    parte: 'Primeira parte',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'crime-e-castigo/1-04.txt',
    estados: { desesperanca: 3, solidao: 2, angustia: 1 },
    intensidade: 3,
    justificativa:
      'Nomeia a forma mais concreta do desespero: não ter uma porta em que bater. E afirma que ninguém deveria viver sem ela.',
  },
  {
    ...comum,
    id: 'crime-02',
    voz: 'Narrador, sobre Raskólnikov',
    texto:
      'Mas o último dia, que chegou de forma tão inesperada e decidiu tudo de uma vez, agiu sobre ele de modo quase mecânico. Era como se alguém o tivesse pegado pela mão e o puxasse, com uma força cega e irresistível, que não era natural e não admitia objeções. Era como se uma ponta da sua roupa tivesse ficado presa na roda de uma máquina, e a máquina começasse a puxá-lo para dentro.',
    original:
      'Последний же день, так нечаянно наступивший и все разом порешивший, подействовал на него почти совсем механически: как будто его кто-то взял за руку и потянул за собой, неотразимо, слепо, с неестественною силой, без возражений. Точно он попал клочком одежды в колесо машины, и его начало в нее втягивать.',
    parte: 'Primeira parte',
    capitulo: 'VI',
    tipo: 'fragmento',
    fonte: 'crime-e-castigo/1-06.txt',
    estados: { obsessao: 3, angustia: 2 },
    intensidade: 3,
    justificativa:
      'Mostra o instante em que a ideia fixa deixa de ser pensada e passa a conduzir: a pessoa assiste a si mesma sendo levada.',
  },
  {
    ...comum,
    id: 'crime-07',
    voz: 'Narrador, sobre Raskólnikov e Sônia',
    texto:
      'Os dois queriam falar, mas não conseguiam. Tinham lágrimas nos olhos. Estavam pálidos e magros, mas naqueles rostos doentes e pálidos já brilhava a aurora de um futuro renovado, de uma ressurreição completa para uma vida nova. O amor os ressuscitou: o coração de um guardava fontes infinitas de vida para o coração do outro.',
    original:
      'Они хотели было говорить, но не могли. Слезы стояли в их глазах. Они оба были бледны и худы; но в этих больных и бледных лицах уже сияла заря обновленного будущего, полного воскресения в новую жизнь. Их воскресила любовь, сердце одного заключало бесконечные источники жизни для сердца другого.',
    parte: 'Epílogo',
    capitulo: 'II',
    tipo: 'fragmento',
    fonte: 'crime-e-castigo/epilogo-02.txt',
    estados: { amor: 3, fe: 2, desesperanca: 2, culpa: 1 },
    intensidade: 3,
    justificativa:
      'Depois de toda a culpa e de todo o isolamento, alguém fica. Fala a quem já não esperava nada: às vezes, a vida recomeça porque outra pessoa permaneceu ao lado.',
  },
  {
    ...comum,
    id: 'crime-04',
    texto:
      'O sofrimento e a dor são sempre obrigatórios para quem tem uma consciência ampla e um coração profundo. Os homens verdadeiramente grandes, me parece, devem sentir neste mundo uma grande tristeza.',
    original:
      'Страдание и боль всегда обязательны для широкого сознания и глубокого сердца. Истинно великие люди, мне кажется, должны ощущать на свете великую грусть',
    parte: 'Terceira parte',
    capitulo: 'V',
    tipo: 'aforismo',
    fonte: 'crime-e-castigo/3-05.txt',
    estados: { angustia: 3, orgulho: 2, solidao: 1 },
    intensidade: 1,
    justificativa:
      'Oferece um sentido à tristeza, mas com uma armadilha: quem fala usa a própria dor para se sentir acima dos outros.',
  },
  {
    ...comum,
    id: 'crime-05',
    texto:
      'Por acaso foi a velha que eu matei? Foi a mim que eu matei, não a velha! Ali, de uma só vez, acabei comigo para sempre!…',
    original:
      'Разве я старушонку убил? Я себя убил, а не старушонку! Тут так-таки разом и ухлопал себя, навеки!..',
    parte: 'Quinta parte',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'crime-e-castigo/5-04.txt',
    estados: { culpa: 3, desesperanca: 2 },
    intensidade: 3,
    justificativa:
      'A culpa em sua forma mais nua: perceber que o mal feito a alguém destruiu também quem o fez.',
  },
  {
    ...comum,
    id: 'crime-06',
    texto:
      'Eu precisava descobrir naquele momento, e descobrir depressa, se eu era um piolho, como todos, ou um homem. Eu seria capaz de ultrapassar o limite ou não? Teria coragem de me abaixar e pegar ou não? Sou uma criatura que treme ou tenho o direito…',
    original:
      'мне надо было узнать тогда, и поскорей узнать, вошь ли я, как все, или человек? Смогу ли я переступить или не смогу! Осмелюсь ли нагнуться и взять или нет? Тварь ли я дрожащая или право имею…',
    parte: 'Quinta parte',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'crime-e-castigo/5-04.txt',
    estados: { orgulho: 3, obsessao: 3, culpa: 1 },
    intensidade: 3,
    justificativa:
      'O orgulho transformado em prova: a necessidade de demonstrar que não se é comum, a ponto de a pergunta engolir tudo o mais.',
  },
]
