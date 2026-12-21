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
  {
    ...comum,
    id: 'crime-08',
    obra: 'Crime e Castigo',
    voz: 'Raskólnikov, consigo mesmo',
    texto:
      'Tudo está nas mãos do homem, e ele deixa tudo passar debaixo do nariz só por covardia… Isso já é um axioma… É curioso: do que as pessoas têm mais medo? De um novo passo, de uma palavra nova e própria, é disso que elas têm mais medo… Aliás, falo demais. É por isso que não faço nada, porque falo demais. Ou talvez seja assim: falo demais porque não faço nada.',
    original:
      'все в руках человека, и все-то он мимо носу проносит, единственно от одной трусости… это уж аксиома… Любопытно, чего люди больше боятся? Нового шага, нового собственного слова они всего больше боятся… А впрочем, я слишком много болтаю. Оттого и ничего не делаю, что болтаю. Пожалуй, впрочем, и так: оттого болтаю, что ничего не делаю.',
    parte: 'Primeira parte',
    capitulo: 'I',
    tipo: 'monologo-ou-dialogo',
    fonte: 'crime-e-castigo/1-01.txt',
    estados: { inquietacao: 3, angustia: 2, vergonha: 1 },
    intensidade: 1,
    justificativa:
      'O círculo de quem pensa demais e não se move aparece aqui quase inteiro. O medo do passo novo é reconhecível, mesmo longe da história de Raskólnikov.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'crime-09',
    obra: 'Crime e Castigo',
    voz: 'Marmeládov, a Raskólnikov',
    texto:
      'A pobreza não é vício, isso é verdade. Sei que a embriaguez também não é virtude, e isso é mais verdade ainda. Mas a miséria, meu caro senhor, a miséria é vício, sim. Na pobreza, o senhor ainda conserva a nobreza dos seus sentimentos naturais. Na miséria, nunca, e ninguém. Por causa da miséria, nem sequer enxotam a pessoa a pauladas: varrem-na da companhia humana com uma vassoura, para que seja mais ofensivo. E é justo, porque na miséria eu sou o primeiro disposto a ofender a mim mesmo.',
    original:
      'бедность не порок, это истина. Знаю я, что и пьянство не добродетель, и это тем паче. Но нищета, милостивый государь, нищета — порок-с. В бедности вы еще сохраняете свое благородство врожденных чувств, в нищете же никогда и никто. За нищету даже и не палкой выгоняют, а метлой выметают из компании человеческой, чтобы тем оскорбительнее было; и справедливо, ибо в нищете я первый сам готов оскорблять себя.',
    parte: 'Primeira parte',
    capitulo: 'II',
    tipo: 'monologo-ou-dialogo',
    fonte: 'crime-e-castigo/1-02.txt',
    estados: { vergonha: 3, desesperanca: 2, ressentimento: 1 },
    intensidade: 2,
    justificativa:
      'Descreve o ponto em que a humilhação vem de fora e acaba morando dentro. Quem já se ofendeu antes que os outros o fizessem vai entender Marmeládov.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'crime-10',
    obra: 'Crime e Castigo',
    voz: 'Marmeládov, na taverna',
    texto:
      '“Venham, dirá ele, venham vocês também! Venham, bêbados, venham, fracos, venham, desavergonhados!” E nós todos iremos, sem vergonha, e ficaremos diante dele. E ele dirá: “Vocês são uns porcos! Têm a imagem da besta e a marca dela, mas venham vocês também!” E os sábios dirão, os sensatos dirão: “Senhor! Por que recebes estes?” E ele dirá: “Recebo-os, sábios, recebo-os, sensatos, porque nenhum deles se considerou digno disso…” E estenderá os braços para nós, e nós cairemos a seus pés… e choraremos… e compreenderemos tudo! Então compreenderemos tudo!… E todos compreenderão… e Katierina Ivánovna… também ela compreenderá… Senhor, venha a nós o teu reino!',
    original:
      '«Выходите, скажет, и вы! Выходите пьяненькие, выходите слабенькие, выходите соромники!» И мы выйдем все, не стыдясь, и станем. И скажет: «Свиньи вы! образа звериного и печати его; но приидите и вы!» И возглаголят премудрые, возглаголят разумные: «Господи! почто сих приемлеши?» И скажет: «Потому их приемлю, премудрые, потому приемлю, разумные, что ни единый из сих сам не считал себя достойным сего…» И прострет к нам руце свои, и мы припадем… и заплачем… и все поймем! Тогда все поймем!.. и все поймут… и Катерина Ивановна… и она поймет… Господи, да приидет царствие твое!',
    parte: 'Primeira parte',
    capitulo: 'II',
    tipo: 'monologo-ou-dialogo',
    fonte: 'crime-e-castigo/1-02.txt',
    estados: { fe: 3, vergonha: 3, culpa: 2 },
    intensidade: 3,
    justificativa:
      'Um bêbado imagina um perdão que chame justamente quem não se acha digno dele. A vergonha, aqui, é a porta de entrada da esperança.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'crime-11',
    obra: 'Crime e Castigo',
    voz: 'Narrador, sobre Raskólnikov',
    texto:
      'Quase achou graça e, ao mesmo tempo, sentiu no peito um aperto que doía. Era como se todo esse passado lhe aparecesse agora em alguma profundeza, lá embaixo, quase invisível sob os seus pés: os pensamentos de antes, os problemas de antes, os temas de antes, as impressões de antes, todo aquele panorama, e ele mesmo, e tudo, tudo… Parecia que ele voava para algum lugar no alto, e tudo desaparecia diante dos seus olhos… Ao fazer um movimento involuntário com a mão, sentiu de repente, no punho fechado, a moeda de vinte copeques. Abriu a mão, olhou fixamente para a moedinha, tomou impulso e a jogou na água. Depois se virou e foi para casa. Teve a impressão de que, naquele minuto, tinha cortado a si mesmo de todos e de tudo, como que com uma tesoura.',
    original:
      'Даже чуть не смешно ему стало и в то же время сдавило грудь до боли. В какой-то глубине, внизу, где-то чуть видно под ногами, показалось ему теперь все это прежнее прошлое, и прежние мысли, и прежние задачи, и прежние темы, и прежние впечатления, и вся эта панорама, и он сам, и все, все… Казалось, он улетал куда-то вверх, и все исчезало в глазах его… Сделав одно невольное движение рукой он вдруг ощутил в кулаке своем зажатый двугривенный. Он разжал руку, пристально поглядел на монетку, размахнулся и бросил ее в воду; затем повернулся и пошел домой. Ему показалось, что он как будто ножницами отрезал себя сам от всех и всего в эту минуту.',
    parte: 'Segunda parte',
    capitulo: 'II',
    tipo: 'fragmento',
    fonte: 'crime-e-castigo/2-02.txt',
    estados: { solidao: 3, culpa: 3, angustia: 2 },
    intensidade: 3,
    justificativa:
      'A culpa o separa até das próprias lembranças. A imagem da tesoura dá forma ao momento em que alguém sente que já não pertence a nada.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'crime-12',
    obra: 'Crime e Castigo',
    voz: 'Svidrigáilov, a Raskólnikov',
    texto:
      'Sempre imaginamos a eternidade como uma ideia que não se pode compreender, uma coisa enorme, enorme! Mas por que precisa ser enorme? E se, em vez de tudo isso, imagine só, houver lá um único quartinho, parecido com uma casa de banho de aldeia, escurecido de fuligem, com aranhas em todos os cantos, e essa for toda a eternidade? Sabe, às vezes é algo assim que me aparece.',
    original:
      'Нам вот все представляется вечность как идея, которую понять нельзя, что-то огромное, огромное! Да почему же непременно огромное? И вдруг, вместо всего этого, представьте себе, будет там одна комнатка, эдак вроде деревенской бани, закоптелая, а по всем углам пауки, и вот и вся вечность. Мне, знаете, в этом роде иногда мерещится.',
    parte: 'Quarta parte',
    capitulo: 'I',
    tipo: 'monologo-ou-dialogo',
    fonte: 'crime-e-castigo/4-01.txt',
    estados: { desesperanca: 3, desilusao: 3, inquietacao: 2 },
    intensidade: 2,
    justificativa:
      'Tira da eternidade toda a grandeza e a deixa do tamanho de um quarto sujo. É o tédio levado às últimas consequências, dito quase em tom de conversa.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'crime-13',
    obra: 'Crime e Castigo',
    voz: 'Raskólnikov e Sônia',
    texto:
      '— Não foi diante de você que me curvei, foi diante de todo o sofrimento humano — disse ele, de um jeito meio selvagem, e foi até a janela. — Escute — acrescentou, voltando para junto dela um minuto depois —, há pouco eu disse a um homem que a ofendeu que ele não vale o seu dedo mindinho… e que hoje fiz uma honra à minha irmã ao sentá-la ao seu lado.\n— Ah, por que o senhor disse isso a eles? E na frente dela? — exclamou Sônia, assustada. — Sentar-se comigo! Uma honra! Mas eu sou… sem honra… sou uma grande, grande pecadora! Ah, por que o senhor disse isso?\n— Não foi pela desonra e pelo pecado que eu disse isso de você, foi pelo seu grande sofrimento.',
    original:
      'Я не тебе поклонился, я всему страданию человеческому поклонился, - как-то дико произнес он и отошел к окну. — Слушай, — прибавил он, воротившись к ней через минуту, — я давеча сказал одному обидчику, что он не стоит одного твоего мизинца… и что я моей сестре сделал сегодня честь, посадив ее рядом с тобою. — Ах, что вы это им сказали! И при ней? — испуганно вскрикнула Соня, - сидеть со мной! Честь! Да ведь я… бесчестная… я великая, великая грешница! Ах, что вы это сказали! — Не за бесчестие и грех я сказал это про тебя, а за великое страдание твое.',
    parte: 'Quarta parte',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'crime-e-castigo/4-04.txt',
    estados: { vergonha: 3, amor: 2, angustia: 2 },
    intensidade: 3,
    justificativa:
      'Sônia só consegue ver em si a desonra. Ele vê o sofrimento e se curva diante dele. Fala a quem precisa ser olhado para além da própria vergonha.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'crime-14',
    obra: 'Crime e Castigo',
    voz: 'Sônia e Raskólnikov',
    texto:
      '— Não, não há agora no mundo inteiro ninguém mais infeliz do que você! — exclamou ela, como em delírio, sem ouvir o que ele dissera, e de repente desatou a chorar, como numa crise de nervos.\nUm sentimento que havia muito ele não conhecia inundou a sua alma como uma onda e a amoleceu de uma vez. Ele não resistiu: duas lágrimas brotaram dos seus olhos e ficaram presas nos cílios.\n— Então você não vai me deixar, Sônia? — dizia ele, olhando para ela quase com esperança.\n— Não, não, nunca, em lugar nenhum!',
    original:
      'Нет, нет тебя несчастнее никого теперь в целом свете! — воскликнула она, как в исступлении, не слыхав его замечания, и вдруг заплакала навзрыд, как в истерике. Давно уже незнакомое ему чувство волной хлынуло в его душу и разом размягчило ее. Он не сопротивлялся ему: две слезы выкатились из его глаз и повисли на ресницах. — Так не оставишь меня, Соня? — говорил он, чуть не с надеждой смотря на нее. — Нет, нет; никогда и нигде!',
    parte: 'Quinta parte',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'crime-e-castigo/5-04.txt',
    estados: { amor: 3, culpa: 3, solidao: 2 },
    intensidade: 3,
    justificativa:
      'Ele acaba de confessar o pior, e a primeira resposta é um abraço. Para a culpa que se imagina sem perdão e sem companhia.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'crime-15',
    obra: 'Crime e Castigo',
    voz: 'Porfíri Petróvitch, a Raskólnikov',
    texto:
      'E daí que o senhor vá passar para outra categoria de pessoas? Não é do conforto que o senhor vai sentir falta, com o coração que tem, não é? E daí que, talvez, durante muito tempo, ninguém o veja? A questão não é o tempo, é o senhor mesmo. Torne-se sol, e todos o verão. O sol, antes de tudo, precisa ser sol.',
    original:
      'Ну что ж, что вы в другой разряд людей перейдете? Не комфорта же жалеть, вам-то, с вашим-то сердцем? Что ж, что вас, может быть, слишком долго никто не увидит? Не во времени дело, а в вас самом. Станьте солнцем, вас все и увидят. Солнцу прежде всего надо быть солнцем.',
    parte: 'Sexta parte',
    capitulo: 'II',
    tipo: 'monologo-ou-dialogo',
    fonte: 'crime-e-castigo/6-02.txt',
    estados: { desesperanca: 3, culpa: 2, fe: 2 },
    intensidade: 1,
    justificativa:
      'Quem acredita que sua vida acabou ouve, do próprio investigador, que ainda há futuro. O conselho pede paciência com o tempo em que ninguém nos vê.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'crime-16',
    obra: 'Crime e Castigo',
    voz: 'Narrador, sobre um sonho de Raskólnikov',
    texto:
      'Mas nunca, nunca as pessoas se consideraram tão inteligentes e tão firmes na verdade quanto os contaminados se consideravam. Nunca consideraram mais inabaláveis as suas sentenças, as suas conclusões científicas, as suas convicções morais e as suas crenças. Aldeias inteiras, cidades e povos inteiros se contaminavam e enlouqueciam. Todos estavam aflitos e não entendiam uns aos outros. Cada um pensava que só nele estava a verdade e se torturava ao olhar para os outros, batia no peito, chorava e torcia as mãos. Não sabiam a quem julgar nem como, não conseguiam concordar sobre o que considerar mal e o que considerar bem.',
    original:
      'Но никогда, никогда люди не считали себя так умными и непоколебимыми в истине, как считали зараженные. Никогда не считали непоколебимее своих приговоров, своих научных выводов, своих нравственных убеждений и верований. Целые селения, целые города и народы заражались и сумасшествовали. Все были в тревоге и не понимали друг друга, всякий думал, что в нем в одном и заключается истина, и мучился, глядя на других, бил себя в грудь, плакал и ломал себе руки. Не знали, кого и как судить, не могли согласиться, что считать злом, что добром.',
    parte: 'Epílogo',
    capitulo: 'II',
    tipo: 'fragmento',
    fonte: 'crime-e-castigo/epilogo-02.txt',
    estados: { orgulho: 3, angustia: 2, solidao: 2 },
    intensidade: 3,
    justificativa:
      'Num pesadelo de febre, a certeza absoluta é a própria doença. O orgulho de ter razão deixa cada um sozinho com a sua verdade.',
    situacao: 'aprovada',
  },
]
