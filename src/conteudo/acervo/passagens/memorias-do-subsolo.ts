import type { Passagem } from '../tipos'

const comum = {
  obra: 'Memórias do Subsolo',
  voz: 'O homem do subsolo, narrador',
  traducao: 'Tradução própria, do russo',
  situacao: 'aprovada',
} as const
const primeira = 'Primeira parte, O subsolo'
const segunda = 'Segunda parte, A propósito da neve molhada'

export const memoriasDoSubsolo: Passagem[] = [
  {
    ...comum,
    id: 'memorias-01',
    texto:
      'Outra coisa me atormentava naquela época: ninguém se parecia comigo, e eu não me parecia com ninguém. “Eu sou um só, e eles são todos”, pensava, e ficava cismando.',
    original:
      'Мучило меня тогда еще одно обстоятельство: именно то, что на меня никто не похож и я ни на кого не похож. «Я-то один, а они-то все», — думал я и — задумывался.',
    parte: segunda,
    capitulo: 'I',
    tipo: 'aforismo',
    fonte: 'memorias-do-subsolo/2-01.txt',
    estados: { solidao: 3, orgulho: 2, angustia: 1 },
    intensidade: 1,
    justificativa:
      'A solidão aqui não é falta de companhia. É sentir-se feito de outra matéria, sem saber se isso é uma ferida ou uma distinção.',
  },
  {
    ...comum,
    id: 'memorias-02',
    texto:
      'Eu explico. O prazer vinha justamente da consciência viva demais da própria humilhação. Vinha de sentir que você chegou ao último muro; que isso é horrível, mas não pode ser de outro jeito; que já não há saída e que você nunca mais será outra pessoa. Mesmo que ainda restassem tempo e fé para se transformar em outra coisa, você com certeza não ia querer. E, se quisesse, também não faria nada, porque, no fundo, talvez nem haja em que se transformar.',
    original:
      'Я вам объясню: наслаждение было тут именно от слишком яркого сознания своего унижения; оттого, что уж сам чувствуешь, что до последней стены дошел; что и скверно это, но что и нельзя тому иначе быть; что уж нет тебе выхода, что уж никогда не сделаешься другим человеком; что если б даже и оставалось еще время и вера, чтоб переделаться во что-нибудь другое, то, наверно, сам бы не захотел переделываться; а захотел бы, так и тут бы ничего не сделал, потому что на самом-то деле и переделываться-то, может быть, не во что.',
    parte: primeira,
    capitulo: 'II',
    tipo: 'monologo-ou-dialogo',
    fonte: 'memorias-do-subsolo/1-02.txt',
    estados: { desesperanca: 3, vergonha: 3, angustia: 2 },
    intensidade: 3,
    justificativa:
      'Descreve o momento em que a falta de saída se torna quase um abrigo: a pessoa se agarra à própria queda porque já não acredita que possa ser outra.',
  },
  {
    ...comum,
    id: 'memorias-03',
    texto:
      'Nas lembranças de todo homem há coisas que ele não conta a todos, talvez só aos amigos. Há outras que ele não conta nem aos amigos: talvez só a si mesmo, e ainda assim em segredo. Mas há, por fim, aquelas que ele tem medo de revelar até a si mesmo. Coisas assim, todo homem decente acumula aos montes. Digo mais: quanto mais decente ele é, mais delas tem.',
    original:
      'Есть в воспоминаниях всякого человека такие вещи, которые он открывает не всем, а разве только друзьям. Есть и такие, которые он и друзьям не откроет, а разве только себе самому, да и то под секретом. Но есть, наконец, и такие, которые даже и себе человек открывать боится, и таких вещей у всякого порядочного человека довольно-таки накопится. То есть даже так: чем более он порядочный человек, тем более у него их и есть.',
    parte: primeira,
    capitulo: 'XI',
    tipo: 'fragmento',
    fonte: 'memorias-do-subsolo/1-11.txt',
    estados: { culpa: 3, vergonha: 3, solidao: 1 },
    intensidade: 2,
    justificativa:
      'Fala do que escondemos até de nós. Há nisso um consolo severo: carregar algo inconfessável não prova falta de caráter, talvez prove o contrário.',
  },
  {
    ...comum,
    id: 'memorias-04',
    texto:
      'Em primeiro lugar, eu já não era capaz de amar. Repito: para mim, amar significava tiranizar e ser moralmente superior. A vida inteira, não consegui nem imaginar outro tipo de amor. Cheguei a tal ponto que hoje, às vezes, penso que o amor é justamente isto: o direito de tiranizar, que a pessoa amada nos concede por vontade própria. Mesmo nos meus devaneios de subsolo, eu só imaginava o amor como uma luta. Começava sempre pelo ódio e terminava com a submissão moral do outro. Depois, já nem conseguia imaginar o que fazer com quem eu tinha submetido.',
    original:
      'Во-первых, я и полюбить уж не мог, потому что, повторяю, любить у меня — значило тиранствовать и нравственно превосходствовать. Я всю жизнь не мог даже представить себе иной любви и до того дошел, что иногда теперь думаю, что любовь-то и заключается в добровольно дарованном от любимого предмета праве над ним тиранствовать. Я и в мечтах своих подпольных иначе и не представлял себе любви, как борьбою, начинал ее всегда с ненависти и кончал нравственным покорением, а потом уж и представить себе не мог, что делать с покоренным предметом.',
    parte: segunda,
    capitulo: 'X',
    tipo: 'monologo-ou-dialogo',
    fonte: 'memorias-do-subsolo/2-10.txt',
    estados: { amor: 3, orgulho: 3, solidao: 2 },
    intensidade: 3,
    justificativa:
      'É a confissão de quem só conhece o amor como domínio. Dialoga com quem afasta os outros por medo de ficar à mercê deles.',
  },
  {
    ...comum,
    id: 'memorias-05',
    texto:
      'Deixem-nos sozinhos, sem um livro, e na mesma hora ficaremos confusos e perdidos. Não saberemos a quem nos juntar nem a que nos agarrar, o que amar e o que odiar, o que respeitar e o que desprezar. Até ser gente nos pesa: gente de verdade, com corpo e sangue próprios. Temos vergonha disso, achamos que é uma desonra e fazemos de tudo para ser uma espécie de homem universal que nunca existiu.',
    original:
      'Оставьте нас одних, без книжки, и мы тотчас запутаемся, потеряемся, — не будем знать, куда примкнуть, чего придержаться; что любить и что ненавидеть, что уважать и что презирать? Мы даже и человеками-то быть тяготимся, — человеками с настоящим, собственным телом и кровью; стыдимся этого, за позор считаем и норовим быть какими-то небывалыми общечеловеками.',
    parte: segunda,
    capitulo: 'X',
    tipo: 'fragmento',
    fonte: 'memorias-do-subsolo/2-10.txt',
    estados: { inquietacao: 3, desilusao: 2, vergonha: 1 },
    intensidade: 2,
    justificativa:
      'Trata da perda de contato com a vida concreta: quando as ideias prontas faltam, já não sabemos o que sentimos nem quem somos.',
  },
  {
    ...comum,
    id: 'memorias-06',
    texto:
      'Não só não consegui me tornar mau: não consegui me tornar coisa nenhuma. Nem mau, nem bom, nem canalha, nem honesto, nem herói, nem inseto. Agora vou terminando a vida no meu canto e me provoco com um consolo raivoso e inútil: o de que um homem inteligente não pode, a sério, se tornar alguma coisa. Só os tolos se tornam.',
    original:
      'Я не только злым, но даже и ничем не сумел сделаться: ни злым, ни добрым, ни подлецом, ни честным, ни героем, ни насекомым. Теперь же доживаю в своем углу, дразня себя злобным и ни к чему не служащим утешением, что умный человек и не может серьезно чем-нибудь сделаться, а делается чем-нибудь только дурак.',
    parte: primeira,
    capitulo: 'I',
    tipo: 'monologo-ou-dialogo',
    fonte: 'memorias-do-subsolo/1-01.txt',
    estados: { desilusao: 3, orgulho: 2, desesperanca: 2 },
    intensidade: 2,
    justificativa:
      'É a desilusão consigo: a vida não tomou forma, e a inteligência serve de desculpa para uma dor que ela não consegue aliviar.',
  },
  {
    ...comum,
    id: 'memorias-07',
    texto:
      'Lá, no seu subsolo nojento e fedorento, nosso camundongo ofendido, surrado e ridicularizado mergulha imediatamente numa raiva fria, venenosa e, acima de tudo, eterna. Durante quarenta anos seguidos, vai recordar a ofensa até os últimos e mais vergonhosos detalhes. A cada vez, vai acrescentar por conta própria detalhes ainda mais vergonhosos, provocando e irritando a si mesmo com a própria fantasia. Terá vergonha dessa fantasia, mas, mesmo assim, vai se lembrar de tudo e remoer tudo. Vai inventar contra si coisas que nunca aconteceram, com a desculpa de que também poderiam ter acontecido. E não vai perdoar nada.',
    original:
      'Там, в своем мерзком, вонючем подполье, наша обиженная, прибитая и осмеянная мышь немедленно погружается в холодную, ядовитую и, главное, вековечную злость. Сорок лет сряду будет припоминать до последних, самых постыдных подробностей свою обиду и при этом каждый раз прибавлять от себя подробности еще постыднейшие, злобно поддразнивая и раздражая себя собственной фантазией. Сама будет стыдиться своей фантазии, но все-таки все припомнит, все переберет, навыдумает на себя небывальщины, под предлогом, что она тоже могла случиться, и ничего не простит.',
    parte: primeira,
    capitulo: 'III',
    tipo: 'fragmento',
    fonte: 'memorias-do-subsolo/1-03.txt',
    estados: { ressentimento: 3, obsessao: 2, vergonha: 2 },
    intensidade: 3,
    justificativa:
      'Mostra a ofensa que deixa de ser um fato e vira morada. Quem remoeu uma humilhação por anos reconhece esse trabalho paciente contra si mesmo.',
  },
  {
    ...comum,
    id: 'memorias-08',
    texto:
      'Eu inventava aventuras para mim mesmo e criava uma vida, só para viver de algum jeito. Quantas vezes, por exemplo, eu me ofendi assim, sem motivo nenhum, de propósito! A gente mesmo sabe que se ofendeu por nada, que está fingindo. Mas insiste tanto que, no fim, palavra, acaba ofendido de verdade.',
    original:
      'Сам себе приключения выдумывал и жизнь сочинял, чтоб хоть как-нибудь да пожить. Сколько раз мне случалось — ну, хоть, например, обижаться, так, не из-за чего, нарочно; и ведь сам знаешь, бывало, что не из-за чего обиделся, напустил на себя, но до того себя доведешь, что под конец, право, и в самом деле обидишься.',
    parte: primeira,
    capitulo: 'V',
    tipo: 'monologo-ou-dialogo',
    fonte: 'memorias-do-subsolo/1-05.txt',
    estados: { ressentimento: 3, inquietacao: 1, solidao: 1 },
    intensidade: 1,
    justificativa:
      'Com ironia, revela que a mágoa às vezes nasce do vazio: sofrer por algo inventado ainda parece melhor do que não sentir nada.',
  },
  {
    ...comum,
    id: 'memorias-09',
    texto:
      'O homem precisa de uma única coisa: querer por conta própria, custe o que custar essa independência e leve aonde levar.',
    original:
      'Человеку надо — одного только самостоятельного хотенья, чего бы эта самостоятельность ни стоила и к чему бы ни привела.',
    parte: primeira,
    capitulo: 'VII',
    tipo: 'aforismo',
    fonte: 'memorias-do-subsolo/1-07.txt',
    estados: { inquietacao: 3, orgulho: 2 },
    intensidade: 1,
    justificativa:
      'Para quem se pergunta se a vida que leva é escolha sua: a liberdade aparece aqui como necessidade, mesmo quando contraria o bom senso.',
  },
  {
    ...comum,
    id: 'memorias-10',
    texto:
      'Mas o homem é uma criatura leviana e nada exemplar. Talvez, como o jogador de xadrez, ele goste apenas do caminho até o objetivo, e não do objetivo em si. E quem sabe? Não dá para garantir, mas talvez tudo o que a humanidade busca na terra esteja só nesse caminhar sem fim, ou seja, na própria vida, e não no objetivo. Porque o objetivo, é claro, só pode ser uma fórmula, como “dois mais dois são quatro”. E “dois mais dois são quatro”, senhores, já não é a vida: é o começo da morte.',
    original:
      'Но человек существо легкомысленное и неблаговидное и, может быть, подобно шахматному игроку, любит только один процесс достижения цели, а не самую цель. И кто знает (поручиться нельзя), может быть, что и вся-то цель на земле, к которой человечество стремится, только и заключается в одной этой беспрерывности процесса достижения, иначе сказать в самой жизни, а не собственно в цели, которая, разумеется, должна быть не иное что, как дважды два четыре, то есть формула, а ведь дважды два четыре есть уже не жизнь, господа, а начало смерти.',
    parte: primeira,
    capitulo: 'IX',
    tipo: 'fragmento',
    fonte: 'memorias-do-subsolo/1-09.txt',
    estados: { inquietacao: 3, desilusao: 2 },
    intensidade: 2,
    justificativa:
      'Dialoga com o vazio de quem chegou aonde queria e não encontrou o que esperava. O sentido talvez estivesse no caminho: quando tudo vira resposta pronta, não resta nada a viver.',
  },
  {
    ...comum,
    id: 'memorias-11',
    texto:
      'Mesmo assim, tenho certeza de que o homem jamais renunciará ao verdadeiro sofrimento, isto é, à destruição e ao caos. Afinal, o sofrimento é a única causa da consciência.',
    original:
      'А между тем я уверен, что человек от настоящего страдания, то есть от разрушения и хаоса, никогда не откажется. Страдание — да ведь это единственная причина сознания.',
    parte: primeira,
    capitulo: 'IX',
    tipo: 'aforismo',
    fonte: 'memorias-do-subsolo/1-09.txt',
    estados: { angustia: 3, inquietacao: 2 },
    intensidade: 2,
    justificativa:
      'Não promete alívio, mas dá à angústia um lugar: ela seria o preço, e também o sinal, de estar desperto.',
  },
  {
    ...comum,
    id: 'memorias-12',
    texto:
      'Mas quanto amor, meu Deus, quanto amor eu vivia nesses meus sonhos, nessas “fugas para tudo o que é belo e sublime”! Era um amor fantástico, é verdade, que nunca se aplicava a nada de humano. Mas havia tanto desse amor que depois, na vida real, eu nem sentia mais necessidade de aplicá-lo: já seria um luxo desnecessário.',
    original:
      'Но сколько любви, господи, сколько любви переживал я, бывало, в этих мечтах моих, в этих «спасеньях во все прекрасное и высокое»: хоть и фантастической любви, хоть и никогда ни к чему человеческому на деле не прилагавшейся, но до того было ее много, этой любви, что потом, на деле, уж и потребности даже не ощущалось ее прилагать: излишняя б уж это роскошь была.',
    parte: segunda,
    capitulo: 'II',
    tipo: 'monologo-ou-dialogo',
    fonte: 'memorias-do-subsolo/2-02.txt',
    estados: { amor: 3, solidao: 3, desilusao: 1 },
    intensidade: 2,
    justificativa:
      'Fala de quem ama muito, mas só em imaginação. O sentimento é verdadeiro; o que falta é alguém real para recebê-lo.',
  },
  {
    ...comum,
    id: 'memorias-13',
    texto:
      'Um homem culto e decente não pode ser vaidoso sem uma exigência ilimitada consigo mesmo e sem se desprezar, às vezes, até o ódio. Mas, quer eu desprezasse os outros, quer os colocasse acima de mim, baixava os olhos diante de quase todos que encontrava.',
    original:
      'Развитой и порядочный человек не может быть тщеславен без неограниченной требовательности к себе самому и не презирая себя в иные минуты до ненависти. Но, презирая ли, ставя ли выше, я чуть не перед каждым встречным опускал глаза.',
    parte: segunda,
    capitulo: 'I',
    tipo: 'fragmento',
    fonte: 'memorias-do-subsolo/2-01.txt',
    estados: { vergonha: 3, orgulho: 3, solidao: 1 },
    intensidade: 2,
    justificativa:
      'Expõe o elo entre se achar mais e se achar menos: a mesma régua severa que despreza os outros é a que obriga a baixar os olhos.',
  },
  {
    ...comum,
    id: 'memorias-14',
    texto: 'Não me deixam… Eu não consigo ser… bom!',
    original: 'Мне не дают… Я не могу быть… добрым!',
    parte: segunda,
    capitulo: 'IX',
    tipo: 'monologo-ou-dialogo',
    fonte: 'memorias-do-subsolo/2-09.txt',
    estados: { culpa: 3, desesperanca: 2, vergonha: 2, amor: 1 },
    intensidade: 3,
    justificativa:
      'Ele diz isso chorando, abraçado por Liza, a quem acabara de humilhar. É o grito de quem fere, sabe que fere e não encontra o caminho de volta.',
  },
  {
    ...comum,
    id: 'memorias-15',
    texto:
      'Sou vaidoso como se tivessem me arrancado a pele, e até o simples ar já me dói.',
    original:
      'я тщеславен так, как будто с меня кожу содрали, и мне уж от одного воздуха больно.',
    parte: segunda,
    capitulo: 'IX',
    tipo: 'aforismo',
    fonte: 'memorias-do-subsolo/2-09.txt',
    estados: { vergonha: 3, orgulho: 3, angustia: 2 },
    intensidade: 3,
    justificativa:
      'Diz em uma imagem o que é viver exposto: quando tudo fere, o orgulho não é arrogância, é falta de pele.',
  },
  {
    ...comum,
    id: 'memorias-16',
    obra: 'Memórias do Subsolo',
    voz: 'O homem do subsolo',
    texto:
      'O que é melhor: uma felicidade barata ou sofrimentos elevados? Vamos, o que é melhor?\nEra isso que me passava pela cabeça naquela noite, sentado em casa, quase morto de dor na alma. Nunca antes eu tinha suportado tanto sofrimento e tanto arrependimento. Mas poderia haver alguma dúvida, quando saí correndo do apartamento, de que eu voltaria para casa no meio do caminho? Nunca mais encontrei Liza e nunca mais ouvi falar dela.',
    original:
      'что лучше — дешевое ли счастие или возвышенные страдания? Ну-ка, что лучше? Так мне мерещилось, когда я сидел в тот вечер у себя дома, едва живой от душевной боли. Никогда я не выносил еще столько страдания и раскаяния; но разве могло быть хоть какое-либо сомнение, когда я выбегал из квартиры, что я не возвращусь с полдороги домой? Никогда больше я не встречал Лизу и ничего не слыхал о ней.',
    parte: 'Segunda parte, A propósito da neve molhada',
    capitulo: 'X',
    tipo: 'monologo-ou-dialogo',
    fonte: 'memorias-do-subsolo/2-10.txt',
    estados: { culpa: 3, desilusao: 2, amor: 1 },
    intensidade: 2,
    justificativa:
      'Ele transforma a crueldade que cometeu em pergunta filosófica, e o remorso atravessa a pergunta. Para quem inventa razões bonitas para não voltar e pedir perdão.',
    situacao: 'aprovada',
  },
]
