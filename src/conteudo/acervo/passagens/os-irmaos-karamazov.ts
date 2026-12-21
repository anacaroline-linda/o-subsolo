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
  {
    ...comum,
    id: 'karamazov-11',
    obra: 'Os Irmãos Karamázov',
    voz: 'Fiódor Pávlovitch, ao stárietz Zóssima',
    texto:
      'Sempre que entro num lugar onde há gente, tenho a impressão de que sou o mais vil de todos e de que todos me tomam por palhaço. Então penso: “Pois vou mesmo bancar o palhaço, não tenho medo da opinião de vocês, porque todos, do primeiro ao último, são mais vis do que eu!” É por isso que sou palhaço, palhaço de vergonha, grande stárietz, de vergonha. É só por desconfiança que faço arruaça. Se, ao entrar, eu tivesse certeza de que todos logo me receberiam como o homem mais amável e mais inteligente, meu Deus, que homem bom eu seria!',
    original:
      'Именно мне всё так и кажется, когда я к людям вхожу, что я подлее всех и что меня все за шута принимают, так вот «давай же я и в самом деле сыграю шута, не боюсь ваших мнений, потому что все вы до единого подлее меня!» Вот потому я и шут, от стыда шут, старец великий, от стыда. От мнительности одной и буяню. Ведь если б я только был уверен, когда вхожу, что все меня за милейшего и умнейшего человека сейчас же примут, — господи! какой бы я тогда был добрый человек!',
    parte: 'Livro II',
    capitulo: 'II',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/02-02.txt',
    estados: { vergonha: 3, ressentimento: 2, orgulho: 2 },
    intensidade: 2,
    justificativa:
      'O palhaço explica a si mesmo: provoca antes de ser rejeitado. Por trás do escândalo, aparece alguém que só queria ter certeza de ser bem recebido.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-12',
    obra: 'Os Irmãos Karamázov',
    voz: 'O stárietz Zóssima, a uma mãe que perdeu o filho',
    texto:
      'E não se console, não precisa se consolar. Não se console e chore. Só que, toda vez que chorar, lembre-se sempre de que o seu filhinho é um dos anjos de Deus, que de lá ele olha para você e a vê, se alegra com as suas lágrimas e as mostra a Deus. E por muito tempo ainda você terá esse grande choro de mãe, mas no fim ele se transformará em alegria tranquila, e as suas lágrimas amargas serão apenas lágrimas de ternura silenciosa e de purificação do coração, que salva do pecado.',
    original:
      'И не утешайся, и не надо тебе утешаться, не утешайся и плачь, только каждый раз, когда плачешь, вспоминай неуклонно, что сыночек твой — есть единый от ангелов божиих — оттуда на тебя смотрит и видит тебя, и на твои слезы радуется, и на них господу богу указывает. И надолго еще тебе сего великого материнского плача будет, но обратится он под конец тебе в тихую радость, и будут горькие слезы твои лишь слезами тихого умиления и сердечного очищения, от грехов спасающего.',
    parte: 'Livro II',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/02-03.txt',
    estados: { angustia: 3, fe: 3, amor: 2 },
    intensidade: 2,
    justificativa:
      'Ele não pede que ela pare de chorar. Dá à dor o direito de existir pelo tempo que for preciso, e só depois fala em paz.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-13',
    obra: 'Os Irmãos Karamázov',
    voz: 'O stárietz Zóssima, a uma mulher atormentada pela culpa',
    texto:
      'Não tenha medo de nada, nunca tenha medo, e não se angustie. Basta que o arrependimento não se esgote em você, e Deus perdoará tudo. Não existe e não pode existir em toda a terra um pecado que o Senhor não perdoe a quem se arrepende de verdade. E o ser humano nem é capaz de cometer um pecado tão grande que esgote o infinito amor de Deus. Ou será que pode existir um pecado maior do que o amor de Deus? Cuide apenas do arrependimento, sem descanso, e afaste de vez o medo. Acredite que Deus a ama de um modo que você nem imagina, que a ama mesmo com o seu pecado e em seu pecado.',
    original:
      'Ничего не бойся, и никогда не бойся, и не тоскуй. Только бы покаяние не оскудевало в тебе — и всё бог простит. Да и греха такого нет и не может быть на всей земле, какого бы не простил господь воистину кающемуся. Да и совершить не может совсем такого греха великого человек, который бы истощил бесконечную божью любовь. Али может быть такой грех, чтобы превысил божью любовь? О покаянии лишь заботься, непрестанном, а боязнь отгони вовсе. Веруй, что бог тебя любит так, как ты и не помышляешь о том, хотя бы со грехом твоим и во грехе твоем любит.',
    parte: 'Livro II',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/02-03.txt',
    estados: { culpa: 3, fe: 3, angustia: 2 },
    intensidade: 2,
    justificativa:
      'Fala diretamente a quem se julga imperdoável. O erro não é diminuído, mas deixa de ser maior do que o amor.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-14',
    obra: 'Os Irmãos Karamázov',
    voz: 'Narrador, sobre Fiódor Pávlovitch',
    texto:
      'Um dia lhe perguntaram: “Por que o senhor odeia tanto aquela pessoa?” E ele respondeu, num acesso do seu descaramento de palhaço: “Por isto: ele, é verdade, não me fez nada, mas eu, em compensação, fiz a ele uma canalhice das mais desonestas e, mal acabei de fazê-la, passei a odiá-lo por causa disso”.',
    original:
      'спросили его раз: «За что вы такого-то так ненавидите?» И он ответил тогда, в припадке своего шутовского бесстыдства: «А вот за что: он, правда, мне ничего не сделал, но зато я сделал ему одну бессовестнейшую пакость, и только что сделал, тотчас же за то и возненавидел его».',
    parte: 'Livro II',
    capitulo: 'VIII',
    tipo: 'fragmento',
    fonte: 'os-irmaos-karamazov/02-08.txt',
    estados: { ressentimento: 3, culpa: 3, vergonha: 1 },
    intensidade: 2,
    justificativa:
      'Revela uma das voltas mais estranhas do ressentimento: odiar alguém pelo mal que nós mesmos lhe fizemos. É mais fácil do que encarar a culpa.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-15',
    obra: 'Os Irmãos Karamázov',
    voz: 'O capitão Snieguiriov, sobre o filho Iliucha',
    texto:
      'De repente, ele se atirou inteiro contra mim, envolveu o meu pescoço com os bracinhos e me apertou. O senhor sabe como são as crianças caladas e orgulhosas, que seguram as lágrimas por muito tempo: quando chega uma dor grande e elas não aguentam mais, as lágrimas não correm, jorram como riachos. Com essas gotas mornas, ele me molhou de repente o rosto todo. Soluçou como numa convulsão, tremia, me apertava contra si, e eu sentado numa pedra. “Papaizinho”, gritava, “papaizinho, querido papaizinho, como ele humilhou o senhor!” Aí também eu comecei a soluçar, e ficamos ali sentados, abraçados, sacudidos pelo choro. “Papaizinho”, dizia ele, “papaizinho!” “Iliucha”, eu dizia, “Iliúchetchka!” Ninguém nos viu naquela hora, só Deus viu. Quem sabe ele anota isso na minha folha de serviço.',
    original:
      'Бросился он вдруг ко мне весь, обнял мне обеими ручонками шею, стиснул меня. Знаете, детки коли молчаливые да гордые, да слезы долго перемогают в себе, да как вдруг прорвутся, если горе большое придет, так ведь не то что слезы потекут-с, а брызнут, словно ручьи-с. Теплыми-то брызгами этими так вдруг и обмочил он мне всё лицо. Зарыдал как в судороге, затрясся, прижимает меня к себе, я сижу на камне, «Папочка, вскрикивает, папочка, милый папочка, как он тебя унизил!» Зарыдал тут и я-с, сидим и сотрясаемся обнявшись. «Папочка, говорит, папочка!» — «Илюша, — говорю ему, — Илюшечка!» Никто-то нас тогда не видел-с, бог один видел, авось мне в формуляр занесет-с.',
    parte: 'Livro IV',
    capitulo: 'VII',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/04-07.txt',
    estados: { vergonha: 3, amor: 3, ressentimento: 2 },
    intensidade: 3,
    justificativa:
      'Um pai humilhado diante do filho é consolado justamente por ele. A vergonha e o amor choram no mesmo abraço.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-16',
    obra: 'Os Irmãos Karamázov',
    voz: 'Ivan Karamázov, a Aliócha',
    texto:
      'Não quero a harmonia. Por amor à humanidade, não quero. Prefiro ficar com os sofrimentos não vingados. Prefiro continuar com o meu sofrimento não vingado e a minha indignação não saciada, mesmo que eu não tenha razão. Além disso, puseram um preço alto demais na harmonia, não cabe em nosso bolso pagar tanto pela entrada. Por isso me apresso em devolver o meu bilhete. E, se sou um homem honesto, tenho a obrigação de devolvê-lo o quanto antes. É o que estou fazendo. Não é Deus que eu não aceito, Aliócha, apenas lhe devolvo o bilhete, com todo o respeito.',
    original:
      'Не хочу гармонии, из-за любви к человечеству не хочу. Я хочу оставаться лучше со страданиями неотомщенными. Лучше уж я останусь при неотомщенном страдании моем и неутоленном негодовании моем, хотя бы я был и неправ. Да и слишком дорого оценили гармонию, не по карману нашему вовсе столько платить за вход. А потому свой билет на вход спешу возвратить обратно. И если только я честный человек, то обязан возвратить его как можно заранее. Это и делаю. Не бога я не принимаю, Алеша, я только билет ему почтительнейше возвращаю.',
    parte: 'Livro V',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/05-04.txt',
    estados: { ressentimento: 3, fe: 3, angustia: 2 },
    intensidade: 3,
    justificativa:
      'Diante do sofrimento das crianças, Ivan recusa qualquer explicação que o justifique. É a revolta de quem não aceita uma paz construída sobre a dor de alguém.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-17',
    obra: 'Os Irmãos Karamázov',
    voz: 'O stárietz Zóssima',
    texto:
      'Você passou por uma criança pequena, passou com raiva, com uma palavra feia, com a alma irada. Talvez nem tenha notado a criança, mas ela o viu, e a sua imagem, feia e indigna, talvez tenha ficado no coraçãozinho indefeso dela. Você não soube disso, mas talvez já tenha lançado nela uma semente má, e essa semente pode crescer, e tudo porque você não se cuidou diante da criança, porque não cultivou em si um amor atento e ativo.',
    original:
      'Вот ты прошел мимо малого ребенка, прошел злобный, со скверным словом, с гневливою душой; ты и не приметил, может, ребенка-то, а он видел тебя, и образ твой, неприглядный и нечестивый, может, в его беззащитном сердечке остался. Ты и не знал сего, а может быть, ты уже тем в него семя бросил дурное, и возрастет оно, пожалуй, а всё потому, что ты не уберегся пред дитятей, потому что любви осмотрительной, деятельной не воспитал в себе.',
    parte: 'Livro VI',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/06-03.txt',
    estados: { culpa: 3, amor: 2, ressentimento: 1 },
    intensidade: 1,
    justificativa:
      'Lembra que a nossa raiva alcança pessoas que nem notamos. A culpa se transforma em cuidado com o que deixamos nos outros.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-18',
    obra: 'Os Irmãos Karamázov',
    voz: 'Grúchenka, contando uma história a Aliócha e Rakítin',
    texto:
      '“Era uma vez uma mulher muito, muito má, e ela morreu. E não deixou nem uma única boa ação. Os demônios a agarraram e a jogaram no lago de fogo. O anjo da guarda dela ficou ali, pensando: de que boa ação dela posso me lembrar, para contar a Deus? Lembrou-se e disse a Deus: ela arrancou uma cebolinha na horta e deu a uma mendiga. E Deus lhe respondeu: pegue essa mesma cebolinha e estenda para ela, no lago. Que ela se agarre e se puxe. Se você a tirar do lago, que vá para o paraíso. Mas, se a cebolinha arrebentar, que a mulher fique onde está agora. O anjo correu até a mulher, estendeu a cebolinha e disse: vamos, mulher, agarre-se e se puxe. E começou a puxá-la com cuidado, e já a tinha quase tirado inteira, quando os outros pecadores do lago viram que a estavam puxando para fora e começaram todos a se agarrar a ela, para serem puxados também. Mas a mulher era muito, muito má e começou a dar pontapés neles: ‘É a mim que estão puxando, não a vocês. A cebolinha é minha, não é de vocês’. Assim que ela disse isso, a cebolinha arrebentou. E a mulher caiu no lago e está queimando até hoje. E o anjo chorou e foi embora.”',
    original:
      '«Жила-была одна баба злющая-презлющая и померла. И не осталось после нее ни одной добродетели. Схватили ее черти и кинули в огненное озеро. А ангел-хранитель ее стоит да и думает: какую бы мне такую добродетель ее припомнить, чтобы богу сказать. Вспомнил и говорит богу: она, говорит, в огороде луковку выдернула и нищенке подала. И отвечает ему бог: возьми ж ты, говорит, эту самую луковку, протяни ей в озеро, пусть ухватится и тянется, и коли вытянешь ее вон из озера, то пусть в рай идет, а оборвется луковка, то там и оставаться бабе, где теперь. Побежал ангел к бабе, протянул ей луковку: на, говорит, баба, схватись и тянись. И стал он ее осторожно тянуть и уж всю было вытянул, да грешники прочие в озере, как увидали, что ее тянут вон, и стали все за нее хвататься, чтоб и их вместе с нею вытянули. А баба-то была злющая-презлющая, и почала она их ногами брыкать: „Меня тянут, а не вас, моя луковка, а не ваша“. Только что она это выговорила, луковка-то и порвалась. И упала баба в озеро и горит по сей день. А ангел заплакал и отошел».',
    parte: 'Livro VII',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/07-03.txt',
    estados: { orgulho: 3, culpa: 2, amor: 2 },
    intensidade: 2,
    justificativa:
      'Um gesto mínimo quase basta para salvar alguém, e uma palavra de egoísmo põe tudo a perder. Grúchenka conta a história porque se reconhece nela.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-19',
    obra: 'Os Irmãos Karamázov',
    voz: 'Narrador, sobre Aliócha',
    texto:
      'Ele não sabia por que abraçava a terra, não tentava entender por que tinha uma vontade tão irresistível de beijá-la, de beijá-la toda, mas a beijava chorando, soluçando, molhando-a com as suas lágrimas, e jurava com arrebatamento amá-la, amá-la para todo o sempre. “Molhe a terra com as lágrimas da sua alegria e ame essas suas lágrimas…”, ressoou em sua alma. Por que ele chorava? Ah, em seu êxtase ele chorava até por aquelas estrelas que brilhavam para ele do abismo, e “não se envergonhava desse arrebatamento”. Era como se os fios de todos esses incontáveis mundos de Deus tivessem se encontrado de uma vez em sua alma, e ela toda estremecia, “em contato com outros mundos”.',
    original:
      'Он не знал, для чего обнимал ее, он не давал себе отчета, почему ему так неудержимо хотелось целовать ее, целовать ее всю, но он целовал ее плача, рыдая и обливая своими слезами, и исступленно клялся любить ее, любить во веки веков. «Облей землю слезами радости твоея и люби сии слезы твои…» — прозвенело в душе его. О чем плакал он? О, он плакал в восторге своем даже и об этих звездах, которые сияли ему из бездны, и «не стыдился исступления сего». Как будто нити ото всех этих бесчисленных миров божиих сошлись разом в душе его, и она вся трепетала, «соприкасаясь мирам иным».',
    parte: 'Livro VII',
    capitulo: 'IV',
    tipo: 'fragmento',
    fonte: 'os-irmaos-karamazov/07-04.txt',
    estados: { fe: 3, amor: 2, inquietacao: 1 },
    intensidade: 3,
    justificativa:
      'Depois da morte de quem mais admirava, Aliócha se deita sobre a terra e chora. O luto se abre numa ligação com tudo o que existe.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-20',
    obra: 'Os Irmãos Karamázov',
    voz: 'O sonho de Mítia (Dmítri Karamázov)',
    texto:
      '— Não, não — Mítia parece ainda não entender —, me diga: por que essas mães que perderam tudo no fogo estão ali paradas? Por que as pessoas são pobres, por que o pequenino é pobre, por que a estepe é nua, por que elas não se abraçam, não se beijam, por que não cantam canções alegres, por que ficaram tão escuras dessa negra desgraça, por que não dão de comer ao pequenino?\nE ele sente dentro de si que, embora pergunte como um louco, sem nexo, quer perguntar exatamente assim, e que é exatamente assim que se deve perguntar. E sente ainda que em seu coração se ergue uma ternura que nunca tinha conhecido, que tem vontade de chorar, que quer fazer alguma coisa por todos, para que o pequenino não chore mais, para que não chore a mãe dele, escura e ressecada, para que, a partir deste minuto, ninguém mais tenha lágrimas.',
    original:
      'Нет, нет, — всё будто еще не понимает Митя, — ты скажи: почему это стоят погорелые матери, почему бедны люди, почему бедно дитё, почему голая степь, почему они не обнимаются, не целуются, почему не поют песен радостных, почему они почернели так от черной беды, почему не кормят дитё? И чувствует он про себя, что хоть он и безумно спрашивает и без толку, но непременно хочется ему именно так спросить и что именно так и надо спросить. И чувствует он еще, что подымается в сердце его какое-то никогда еще не бывалое в нем умиление, что плакать ему хочется, что хочет он всем сделать что-то такое, чтобы не плакало больше дитё, не плакала бы и черная иссохшая мать дити, чтоб не было вовсе слез от сей минуты ни у кого',
    parte: 'Livro IX',
    capitulo: 'VIII',
    tipo: 'fragmento',
    fonte: 'os-irmaos-karamazov/09-08.txt',
    estados: { angustia: 3, amor: 3, culpa: 2 },
    intensidade: 3,
    justificativa:
      'As perguntas são de criança e ninguém sabe respondê-las. O sofrimento alheio deixa de ser cenário e pede, com urgência, que se faça alguma coisa.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-21',
    obra: 'Os Irmãos Karamázov',
    voz: 'Kólia Krassótkin e Aliócha',
    texto:
      '— Karamázov, me diga, estou muito ridículo agora?\n— Não pense nisso, não pense nisso de jeito nenhum! — exclamou Aliócha. — E o que é ser ridículo? Quantas vezes uma pessoa é ou parece ridícula! Além disso, hoje em dia quase todas as pessoas de talento têm um medo terrível de ser ridículas, e por isso são infelizes.',
    original:
      'Карамазов, скажите, я очень теперь смешон? — Да не думайте же про это, не думайте об этом совсем! — воскликнул Алеша. — Да и что такое смешон? Мало ли сколько раз бывает или кажется смешным человек? Притом же нынче почти все люди со способностями ужасно боятся быть смешными и тем несчастны.',
    parte: 'Livro X',
    capitulo: 'VI',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/10-06.txt',
    estados: { vergonha: 3, orgulho: 2, inquietacao: 1 },
    intensidade: 1,
    justificativa:
      'Um menino orgulhoso faz a pergunta que muitos adultos escondem. A resposta de Aliócha tira do ridículo o peso de uma sentença.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-22',
    obra: 'Os Irmãos Karamázov',
    voz: 'Aliócha e Ivan Karamázov',
    texto:
      '— Não, Ivan, você mesmo disse a si várias vezes que o assassino é você.\n— Quando eu disse?… Eu estava em Moscou… Quando eu disse? — balbuciou Ivan, completamente perdido.\n— Você disse isso a si mesmo muitas vezes, quando ficava sozinho, nestes dois meses terríveis — continuou Aliócha, baixo e com clareza, como antes. Mas já falava como que fora de si, como que não por vontade própria, obedecendo a uma ordem irresistível. — Você se acusou e confessou a si mesmo que o assassino não é outro senão você. Mas não foi você quem matou. Você está enganado, o assassino não é você, está me ouvindo, não é você!',
    original:
      'Нет, Иван, ты сам себе несколько раз говорил, что убийца ты. — Когда я говорил?.. Я в Москве был… Когда я говорил? — совсем потерянно пролепетал Иван. — Ты говорил это себе много раз, когда оставался один в эти страшные два месяца, — по-прежнему тихо и раздельно продолжал Алеша. Но говорил он уже как бы вне себя, как бы не своею волей, повинуясь какому-то непреодолимому велению. — Ты обвинял себя и признавался себе, что убийца никто как ты. Но убил не ты, ты ошибаешься, не ты убийца, слышишь меня, не ты!',
    parte: 'Livro XI',
    capitulo: 'V',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/11-05.txt',
    estados: { culpa: 3, obsessao: 2, amor: 2 },
    intensidade: 3,
    justificativa:
      'Aliócha diz em voz alta a acusação que o irmão repetia sozinho, e a desmente. Para quem se condena em silêncio, no meio da noite.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-23',
    obra: 'Os Irmãos Karamázov',
    voz: 'O diabo, a Ivan Karamázov',
    texto:
      'Meu sonho é encarnar, mas de vez, sem volta, em alguma comerciante gorda, de mais de cem quilos, e acreditar em tudo o que ela acredita. Meu ideal é entrar numa igreja e acender uma vela de todo o coração, juro por Deus. Aí terminariam os meus sofrimentos.',
    original:
      'Моя мечта это — воплотиться, но чтоб уж окончательно, безвозвратно, в какую-нибудь толстую семипудовую купчиху и всему поверить, во что она верит. Мой идеал — войти в церковь и поставить свечку от чистого сердца, ей-богу так. Тогда предел моим страданиям.',
    parte: 'Livro XI',
    capitulo: 'IX',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/11-09.txt',
    estados: { fe: 3, desilusao: 2, inquietacao: 2 },
    intensidade: 1,
    justificativa:
      'Até o diabo inveja quem acredita com simplicidade. Com humor, fala do cansaço de quem duvida de tudo e gostaria de descansar numa fé qualquer.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'karamazov-24',
    obra: 'Os Irmãos Karamázov',
    voz: 'O capitão Snieguiriov, lembrando um pedido do filho',
    texto:
      'Ele estava deitado, de noite, e eu sentado ao lado, e de repente ele pediu: “Papaizinho, quando cobrirem a minha cova de terra, esfarele em cima dela uma casquinha de pão, para os pardais virem. Eu vou ouvir que eles vieram e vou ficar alegre por não estar deitado sozinho”.',
    original:
      'лежал он ночью, а я подле сидел, и вдруг приказал: «Папочка, когда засыплют мою могилку, покроши на ней корочку хлебца, чтоб воробушки прилетали, я услышу, что они прилетели, и мне весело будет, что я не один лежу».',
    parte: 'Epílogo',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'os-irmaos-karamazov/epilogo-03.txt',
    estados: { solidao: 3, amor: 3, angustia: 2 },
    intensidade: 2,
    justificativa:
      'O pedido de um menino que teme ficar sozinho e pensa em pássaros. Delicado e dolorido, para quem cuida da memória de alguém que se foi.',
    situacao: 'aprovada',
  },
]
