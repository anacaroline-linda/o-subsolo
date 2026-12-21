import type { Passagem } from '../tipos'

const comum = {
  obra: 'Os Irmãos Karamázov',
  traducao: 'Tradução própria, do russo',
  situacao: 'aprovada',
} as const

export const osIrmaosKaramazov: Passagem[] = [
  {
    ...comum,
    id: 'karamazov-01',
    voz: 'O stárietz Zóssima, a Fiódor Pávlovitch',
    texto:
      'Quem mente para si mesmo é também o primeiro a se ofender. Afinal, às vezes é muito agradável se ofender, não é mesmo? A pessoa sabe que ninguém a ofendeu. Sabe que ela mesma inventou a ofensa e mentiu para enfeitar, que exagerou para compor a cena, que se agarrou a uma palavra e fez de uma ervilha uma montanha. Sabe de tudo isso e, mesmo assim, é a primeira a se ofender. Ofende-se até sentir gosto, até sentir um grande prazer, e assim chega à inimizade verdadeira…',
    original:
      'Лгущий себе самому прежде всех и обидеться может. Ведь обидеться иногда очень приятно, не так ли? И ведь знает человек, что никто не обидел его, а что он сам себе обиду навыдумал и налгал для красы, сам преувеличил, чтобы картину создать, к слову привязался и из горошинки сделал гору, — знает сам это, а все-таки самый первый обижается, обижается до приятности, до ощущения большого удовольствия, а тем самым доходит и до вражды истинной…',
    parte: 'Livro II',
    capitulo: 'II',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/02-02.txt',
    estados: { ressentimento: 3, orgulho: 2, culpa: 1 },
    intensidade: 2,
    justificativa:
      'Descreve com lucidez o prazer secreto da mágoa. Convida quem está ressentido a perguntar quanto da ferida foi ele mesmo que aumentou.',
  },
  {
    ...comum,
    id: 'karamazov-02',
    voz: 'O stárietz Zóssima',
    texto:
      'O amor ativo, comparado ao amor sonhado, é uma coisa cruel e assustadora. O amor sonhado tem sede de uma façanha rápida, que o satisfaça logo e que todos vejam. Há quem chegue a dar até a vida, contanto que não demore, que tudo aconteça depressa, como num palco, e que todos olhem e elogiem. Já o amor ativo é trabalho e perseverança. Para alguns, talvez seja toda uma ciência.',
    original:
      'любовь деятельная сравнительно с мечтательною есть дело жестокое и устрашающее. Любовь мечтательная жаждет подвига скорого, быстро удовлетворимого и что бы все на него глядели. Тут действительно доходит до того, что даже и жизнь отдают, только бы не продлилось долго, а поскорей совершилось, как бы на сцене, и чтобы все глядели и хвалили. Любовь же деятельная — это работа и выдержка, а для иных так, пожалуй, целая наука.',
    parte: 'Livro II',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/02-04.txt',
    estados: { amor: 3, desilusao: 3, fe: 1 },
    intensidade: 1,
    justificativa:
      'Separa o amor imaginado do amor vivido. Dialoga com quem se decepcionou ao descobrir que amar, todos os dias, dá trabalho.',
  },
  {
    ...comum,
    id: 'karamazov-03',
    voz: 'Dmítri Karamázov, a Aliócha',
    texto:
      'A beleza é uma coisa terrível e assustadora! Terrível porque não se pode defini-la, e não se pode defini-la porque Deus só nos deu enigmas. Aqui as margens se encontram. Aqui todas as contradições vivem juntas.',
    original:
      'Красота — это страшная и ужасная вещь! Страшная, потому что неопределимая, а определить нельзя потому, что бог задал одни загадки. Тут берега сходятся, тут все противоречия вместе живут.',
    parte: 'Livro III',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/03-03.txt',
    estados: { obsessao: 3, amor: 2, inquietacao: 2 },
    intensidade: 2,
    justificativa:
      'Fala do fascínio que domina e assusta ao mesmo tempo. Quem está tomado por um desejo reconhece essas margens que se encontram.',
  },
  {
    ...comum,
    id: 'karamazov-04',
    voz: 'Ivan Karamázov, a Aliócha',
    texto:
      'Tenho vontade de viver, e vivo, mesmo contra a lógica. Posso não acreditar na ordem das coisas, mas me são queridas as folhinhas pegajosas que se abrem na primavera. Me é querido o céu azul. Me são queridas certas pessoas que às vezes, acredite, a gente ama sem saber por quê. E certos feitos humanos, nos quais talvez eu já nem acredite há muito tempo, mas que ainda honro de coração, por uma velha lembrança.',
    original:
      'Жить хочется, и я живу, хотя бы и вопреки логике. Пусть я не верю в порядок вещей, но дороги мне клейкие, распускающиеся весной листочки, дорого голубое небо, дорог иной человек, которого иной раз, поверишь ли, не знаешь за что и любишь, дорог иной подвиг человеческий, в который давно уже, может быть, перестал и верить, а все-таки по старой памяти чтишь его сердцем.',
    parte: 'Livro V',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/05-03.txt',
    estados: { desilusao: 3, inquietacao: 3, desesperanca: 2, amor: 2 },
    intensidade: 2,
    justificativa:
      'Para quem perdeu as certezas e, mesmo assim, ainda se comove com alguma coisa. O apego à vida resiste onde a razão já desistiu.',
  },
  {
    ...comum,
    id: 'karamazov-05',
    voz: 'O Grande Inquisidor, no poema de Ivan',
    texto:
      'Nada é mais sedutor para o homem do que a liberdade da sua consciência. Mas também nada é mais torturante.',
    original:
      'Нет ничего обольстительнее для человека, как свобода его совести, но нет ничего и мучительнее.',
    parte: 'Livro V',
    capitulo: 'V',
    tipo: 'aforismo',
    fonte: 'os-irmaos-karamazov/05-05.txt',
    estados: { angustia: 3, inquietacao: 3, culpa: 1 },
    intensidade: 2,
    justificativa:
      'Dá nome à angústia de ter que escolher: a mesma liberdade que desejamos é a que não nos deixa dormir.',
  },
  {
    ...comum,
    id: 'karamazov-06',
    voz: 'Markel, irmão de Zóssima, à mãe',
    texto:
      'Saiba que, na verdade, cada um de nós é culpado diante de todos, por todos e por tudo. Não sei como lhe explicar isso, mas sinto que é assim, a ponto de doer.',
    original:
      'знай, что воистину всякий пред всеми за всех и за всё виноват. Не знаю я, как истолковать тебе это, но чувствую, что это так до мучения.',
    parte: 'Livro VI',
    capitulo: 'II',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/06-02.txt',
    estados: { culpa: 3, fe: 3, amor: 2 },
    intensidade: 2,
    justificativa:
      'Uma culpa que não esmaga, e sim aproxima: reconhecer-se responsável pelos outros é aqui o começo da ternura.',
  },
  {
    ...comum,
    id: 'karamazov-07',
    voz: 'O visitante misterioso, no relato de Zóssima',
    texto:
      'Hoje, cada um procura se separar ao máximo dos outros e quer experimentar em si mesmo a plenitude da vida. Mas todos esses esforços não levam à plenitude da vida, e sim a um completo suicídio. Em vez de realizar plenamente o próprio ser, as pessoas caem no isolamento total. Em nosso século, todos se dividiram em unidades. Cada um se isola em sua toca, se afasta do outro, se esconde e esconde o que tem. E acaba se afastando das pessoas e afastando as pessoas de si.',
    original:
      'Ибо всякий-то теперь стремится отделить свое лицо наиболее, хочет испытать в себе самом полноту жизни, а между тем выходит изо всех его усилий вместо полноты жизни лишь полное самоубийство, ибо вместо полноты определения существа своего впадают в совершенное уединение. Ибо все-то в наш век разделились на единицы, всякий уединяется в свою нору, всякий от другого отдаляется, прячется и, что имеет, прячет и кончает тем, что сам от людей отталкивается и сам людей от себя отталкивает.',
    parte: 'Livro VI',
    capitulo: 'II',
    tipo: 'fragmento',
    fonte: 'os-irmaos-karamazov/06-02.txt',
    estados: { solidao: 3, orgulho: 2, desilusao: 1 },
    intensidade: 2,
    justificativa:
      'Vê a solidão como doença de uma época: ao se proteger dos outros para ser inteiro, cada um acaba menor.',
  },
  {
    ...comum,
    id: 'karamazov-08',
    voz: 'O stárietz Zóssima',
    texto:
      '“O que é o inferno?” Penso assim: “É o sofrimento por já não ser possível amar”.',
    original:
      '«Что есть ад?» Рассуждаю так: «Страдание о том, что нельзя уже более любить».',
    parte: 'Livro VI',
    capitulo: 'III',
    tipo: 'aforismo',
    fonte: 'os-irmaos-karamazov/06-03.txt',
    estados: { amor: 3, desesperanca: 2, culpa: 2, fe: 1 },
    intensidade: 3,
    justificativa:
      'Define o pior sofrimento não como castigo, mas como amor que chegou tarde. Fala a quem sente que se fechou ou que perdeu a hora.',
  },
  {
    ...comum,
    id: 'karamazov-09',
    voz: 'Dmítri Karamázov, a Aliócha',
    texto:
      'Deus me atormenta. É só isso que me atormenta. E se ele não existir?',
    original: 'А меня бог мучит. Одно только это и мучит. А что, как его нет?',
    parte: 'Livro XI',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/11-04.txt',
    estados: { fe: 3, inquietacao: 3, angustia: 2, obsessao: 1 },
    intensidade: 3,
    justificativa:
      'A fé vivida como tormento, e não como repouso: só se atormenta assim quem não consegue deixar de perguntar.',
  },
  {
    ...comum,
    id: 'karamazov-10',
    voz: 'Aliócha Karamázov, aos meninos',
    texto:
      'Saibam que não há nada mais elevado, mais forte, mais saudável e mais útil para a vida que vocês têm pela frente do que uma boa lembrança, sobretudo quando ela vem da infância, da casa dos pais. Falam muito a vocês sobre educação. Mas uma lembrança bela e sagrada, guardada desde a infância, talvez seja a melhor educação que existe. Quem leva consigo muitas lembranças assim está salvo para a vida inteira. E, mesmo que reste uma única boa lembrança em nosso coração, um dia ela também pode servir para nos salvar.',
    original:
      'Знайте же, что ничего нет выше, и сильнее, и здоровее, и полезнее впредь для жизни, как хорошее какое-нибудь воспоминание, и особенно вынесенное еще из детства, из родительского дома. Вам много говорят про воспитание ваше, а вот какое-нибудь этакое прекрасное, святое воспоминание, сохраненное с детства, может быть, самое лучшее воспитание и есть. Если много набрать таких воспоминаний с собою в жизнь, то спасен человек на всю жизнь. И даже если и одно только хорошее воспоминание при нас останется в нашем сердце, то и то может послужить когда-нибудь нам во спасение.',
    parte: 'Epílogo',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/epilogo-03.txt',
    estados: { fe: 3, amor: 2, desesperanca: 1 },
    intensidade: 1,
    justificativa:
      'Uma esperança discreta: não é preciso ter tudo resolvido, basta que algo bom tenha existido e ainda seja lembrado.',
  },
]
