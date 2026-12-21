import type { Passagem } from '../tipos'

const comum = { traducao: 'Tradução própria, do russo' } as const

export const oIdiota: Passagem[] = [
  {
    ...comum,
    id: 'idiota-01',
    obra: 'O Idiota',
    voz: 'O príncipe Míchkin, sobre a pena de morte',
    texto:
      'O assassinato por sentença é incomparavelmente mais terrível do que o cometido por um bandido. Quem é morto por bandidos, esfaqueado à noite, numa floresta ou em outro lugar qualquer, ainda tem esperança de se salvar, e a tem até o último instante. Já houve casos em que a garganta estava cortada e a pessoa ainda tinha esperança, ou corria, ou suplicava. Mas aqui toda essa última esperança, com a qual é dez vezes mais fácil morrer, é tirada com certeza. Aqui há uma sentença, e é justamente em saber que não haverá como escapar que está todo o horrível tormento. E não existe no mundo tormento mais forte do que esse.',
    original:
      'Убийство по приговору несоразмерно ужаснее, чем убийство разбойничье. Тот, кого убивают разбойники, режут ночью, в лесу или как-нибудь, непременно еще надеется, что спасется, до самого последнего мгновения. Примеры бывали, что уж горло перерезано, а он еще надеется, или бежит, или просит. А тут, всю эту последнюю надежду, с которою умирать в десять раз легче, отнимают наверно; тут приговор, и в том, что наверно не избегнешь, вся ужасная-то мука и сидит, и сильнее этой муки нет на свете.',
    parte: 'Primeira parte',
    capitulo: 'II',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-idiota/1-02.txt',
    estados: { angustia: 3, desesperanca: 2, inquietacao: 1 },
    intensidade: 3,
    justificativa:
      'Fala do sofrimento que a certeza provoca: enquanto existe uma dúvida, existe por onde escapar. Quem vive a angústia de algo inevitável reconhece esse limite.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-02',
    obra: 'O Idiota',
    voz: 'O príncipe Míchkin, contando o que ouviu de um condenado',
    texto:
      'O desconhecido e a aversão por aquele novo estado, que chegaria a qualquer momento, eram terríveis. Mas ele conta que nada lhe foi tão penoso naquela hora quanto um pensamento que não parava: “E se eu não morresse? E se a vida me fosse devolvida? Que infinito! E tudo isso seria meu! Então eu transformaria cada minuto em um século inteiro, não perderia nada, contaria cada minuto, um por um, e não gastaria mais nenhum à toa!”',
    original:
      'Неизвестность и отвращение от этого нового, которое будет и сейчас наступит, были ужасны; но он говорит, что ничего не было для него в это время тяжело, как беспрерывная мысль: «Что если бы не умирать! Что если бы воротить жизнь, — какая бесконечность! И всё это было бы мое! Я бы тогда каждую минуту в целый век обратил, ничего бы не потерял, каждую бы минуту счетом отсчитывал, уж ничего бы даром не истратил!»',
    parte: 'Primeira parte',
    capitulo: 'V',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-idiota/1-05.txt',
    estados: { inquietacao: 3, angustia: 3, desesperanca: 1 },
    intensidade: 3,
    justificativa:
      'Um homem a minutos da morte descobre quanto tempo há em um minuto. A passagem devolve essa pergunta a quem sente a vida escorrer sem ser vivida.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-03',
    obra: 'O Idiota',
    voz: 'Nastássia Filíppovna, ao príncipe Míchkin',
    texto:
      'Por acaso eu mesma não sonhava com você? Nisso você tem razão: eu sonhava fazia muito tempo, ainda na aldeia, na casa dele, onde vivi cinco anos completamente sozinha. Eu pensava e pensava, sonhava e sonhava. E imaginava sempre alguém como você, bom, honesto, direito, até bobinho como você, que de repente chegasse e dissesse: “A senhora não tem culpa, Nastássia Filíppovna, e eu a adoro!” E às vezes eu sonhava tanto que era de enlouquecer…',
    original:
      'Разве я сама о тебе не мечтала? Это ты прав, давно мечтала, еще в деревне у него, пять лет прожила одна-одинехонька; думаешь-думаешь, бывало-то, мечтаешь-мечтаешь, — и вот всё такого, как ты воображала, доброго, честного, хорошего и такого же глупенького, что вдруг придет да и скажет: «Вы не виноваты, Настасья Филипповна, а я вас обожаю!» Да так бывало размечтаешься, что с ума сойдешь…',
    parte: 'Primeira parte',
    capitulo: 'XVI',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-idiota/1-16.txt',
    estados: { desilusao: 3, solidao: 3, amor: 2, vergonha: 2 },
    intensidade: 3,
    justificativa:
      'Ela esperou anos por alguém que a absolvesse e, quando essa pessoa chega, já não consegue acreditar. É a dor de um sonho que se realiza tarde demais.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-04',
    obra: 'O Idiota',
    voz: 'Rogójin, ao príncipe Míchkin',
    texto:
      'Quando você não está na minha frente, logo sinto raiva de você, Liev Nikoláievitch. Nestes três meses em que não o vi, senti raiva de você a cada minuto, juro por Deus. Dava vontade de pegar e envenenar você com alguma coisa! É isso. Agora não faz nem quinze minutos que está sentado comigo, e toda a minha raiva já vai passando, e você volta a me ser querido como antes. Fique um pouco comigo…',
    original:
      'Я, как тебя нет предо мною, то тотчас же к тебе злобу и чувствую, Лев Николаевич. В эти три месяца, что я тебя не видал, каждую минуту на тебя злобился, ей-богу. Так бы тебя взял и отравил чем-нибудь! Вот как. Теперь ты четверти часа со мной не сидишь, а уж вся злоба моя проходит, и ты мне опять по-прежнему люб. Посиди со мной…',
    parte: 'Segunda parte',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-idiota/2-03.txt',
    estados: { ressentimento: 3, amor: 2, solidao: 1 },
    intensidade: 2,
    justificativa:
      'O ódio cresce na ausência e se desfaz diante do rosto do outro. Fala a quem alimenta uma mágoa de longe e teme descobrir que ainda gosta da pessoa.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-05',
    obra: 'O Idiota',
    voz: 'Pensamentos do príncipe Míchkin, sobre Rogójin e Nastássia Filíppovna',
    texto:
      'Rogójin calunia a si mesmo. Ele tem um coração imenso, capaz de sofrer e de sentir compaixão. Quando souber toda a verdade, quando se convencer de que criatura digna de pena é essa mulher ferida e meio louca, será que não vai perdoar tudo o que passou, todos os seus tormentos? Será que não vai se tornar o seu servo, o seu irmão, o seu amigo, a sua providência? A compaixão dará sentido a tudo e ensinará o próprio Rogójin. A compaixão é a mais importante e, talvez, a única lei da existência de toda a humanidade.',
    original:
      'Рогожин на себя клевещет; у него огромное сердце, которое может и страдать и сострадать. Когда он узнает всю истину и когда убедится, какое жалкое существо эта поврежденная, полоумная, — разве не простит он ей тогда всё прежнее, все мучения свои? Разве не станет ее слугой, братом, другом, провидением? Сострадание осмыслит и научит самого Рогожина. Сострадание есть главнейший и, может быть, единственный закон бытия всего человечества.',
    parte: 'Segunda parte',
    capitulo: 'V',
    tipo: 'fragmento',
    fonte: 'o-idiota/2-05.txt',
    estados: { amor: 3, culpa: 1, fe: 2 },
    intensidade: 2,
    justificativa:
      'Míchkin procura o que há de bom em quem todos temem. Para ele, a compaixão vem antes do julgamento e é capaz de ensinar até quem se acredita incapaz de amar.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-06',
    obra: 'O Idiota',
    voz: 'O príncipe Míchkin, a Keller',
    texto:
      'Dois pensamentos se encontraram, e isso acontece com muita frequência. Comigo, o tempo todo. Aliás, acho que isso não é bom e, sabe, Keller, é do que mais me censuro. Foi como se agora o senhor tivesse falado de mim. Às vezes eu até chegava a pensar — continuou o príncipe, muito sério, sincera e profundamente interessado — que todas as pessoas são assim, e já começava a me aprovar, porque é terrivelmente difícil lutar contra esses pensamentos duplos. Eu sei por experiência. Só Deus sabe como eles vêm e de onde nascem. Mas o senhor chama isso francamente de baixeza! Agora eu também vou voltar a ter medo desses pensamentos.',
    original:
      'Две мысли вместе сошлись, это очень часто случается. Со мной беспрерывно. Я, впрочем, думаю, что это нехорошо, и, знаете, Келлер, я в этом всего больше укоряю себя. Вы мне точно меня самого теперь рассказали. Мне даже случалось иногда думать, — продолжал князь очень серьезно, истинно и глубоко заинтересованный, — что и все люди так, так что я начал было и одобрять себя, потому что с этими двойными мыслями ужасно трудно бороться; я испытал. Бог знает, как они приходят и зарождаются. Но вот вы же называете это прямо низостью! Теперь и я опять начну этих мыслей бояться.',
    parte: 'Segunda parte',
    capitulo: 'XI',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-idiota/2-11.txt',
    estados: { culpa: 3, vergonha: 2, inquietacao: 2 },
    intensidade: 1,
    justificativa:
      'Quase nenhum gesto nasce de um só motivo. Dialoga com quem se culpa por perceber um interesse escondido até em suas boas ações.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-07',
    obra: 'O Idiota',
    voz: 'Ippolit, em sua confissão',
    texto:
      'Ah, podem ter certeza de que Colombo não foi feliz quando descobriu a América, e sim enquanto a descobria. Podem ter certeza de que o momento mais alto da sua felicidade foi, talvez, exatamente três dias antes da descoberta do Novo Mundo, quando a tripulação amotinada, em desespero, quase virou o navio de volta para a Europa! O que importa aqui não é o Novo Mundo, ele que afundasse. Colombo morreu quase sem tê-lo visto e, no fundo, sem saber o que tinha descoberto. O que importa é a vida, somente a vida, descobri-la sem parar, eternamente, e não a descoberta em si!',
    original:
      'О, будьте уверены, что Колумб был счастлив не тогда, когда открыл Америку, а когда открывал ее; будьте уверены, что самый высокий момент его счастья был, может быть, ровно за три дня до открытия Нового Света, когда бунтующий экипаж в отчаянии чуть не поворотил корабля в Европу, назад! Не в Новом Свете тут дело, хотя бы он провалился. Колумб помер, почти не видав его и, в сущности, не зная, что он открыл. Дело в жизни, в одной жизни, — в открывании ее, беспрерывном и вечном, а совсем не в открытии!',
    parte: 'Terceira parte',
    capitulo: 'V',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-idiota/3-05.txt',
    estados: { inquietacao: 3, desilusao: 2, obsessao: 1 },
    intensidade: 2,
    justificativa:
      'Um rapaz doente, que sabe ter pouco tempo, defende a busca contra a chegada. Consola e provoca quem alcançou o que queria e se sentiu vazio.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-08',
    obra: 'O Idiota',
    voz: 'Ippolit, em sua confissão',
    texto:
      'Em todo pensamento humano genial ou novo, ou simplesmente em todo pensamento humano sério que nasce na cabeça de alguém, sempre resta alguma coisa que não há como transmitir aos outros, ainda que você escreva volumes inteiros e explique o seu pensamento durante trinta e cinco anos. Sempre restará alguma coisa que por nada no mundo vai querer sair do seu crânio e que ficará com você para sempre. E com ela você morrerá, sem ter transmitido a ninguém, talvez, justamente o mais importante da sua ideia.',
    original:
      'во всякой гениальной или новой человеческой мысли, или просто даже во всякой серьезной человеческой мысли, зарождающейся в чьей-нибудь голове, всегда остается нечто такое, чего никак нельзя передать другим людям, хотя бы вы исписали целые томы и растолковывали вашу мысль тридцать пять лет; всегда останется нечто, что ни за что не захочет выйти из-под вашего черепа и останется при вас навеки; с тем вы и умрете, не передав никому, может быть, самого-то главного из вашей идеи.',
    parte: 'Terceira parte',
    capitulo: 'V',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-idiota/3-05.txt',
    estados: { solidao: 3, angustia: 2, inquietacao: 1 },
    intensidade: 2,
    justificativa:
      'Há uma solidão que nem a melhor conversa resolve: a de não conseguir passar ao outro o que mais importa. Aqui ela é dita com exatidão.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-09',
    obra: 'O Idiota',
    voz: 'Ippolit, diante de um quadro do Cristo morto',
    texto:
      'Diante desse quadro, a natureza aparece como um animal enorme, implacável e mudo. Ou melhor, seria muito mais exato dizer, embora pareça estranho, que aparece como uma máquina gigantesca, de construção moderna, que sem nenhum sentido agarrou, triturou e engoliu, surda e insensível, um ser grandioso e sem preço. Um ser que, sozinho, valia toda a natureza e todas as suas leis, toda a terra, que talvez tenha sido criada unicamente para que esse ser aparecesse!',
    original:
      'Природа мерещится при взгляде на эту картину в виде какого-то огромного, неумолимого и немого зверя или, вернее, гораздо вернее сказать, хоть и странно, — в виде какой-нибудь громадной машины новейшего устройства, которая бессмысленно захватила, раздробила и поглотила в себя, глухо и бесчувственно, великое и бесценное существо — такое существо, которое одно стоило всей природы и всех законов ее, всей земли, которая и создавалась-то, может быть, единственно для одного только появления этого существа!',
    parte: 'Terceira parte',
    capitulo: 'VI',
    tipo: 'fragmento',
    fonte: 'o-idiota/3-06.txt',
    estados: { desesperanca: 3, fe: 2, angustia: 2 },
    intensidade: 3,
    justificativa:
      'É a visão de um mundo que destrói sem perceber até o que tem de mais precioso. Dialoga com a fé posta à prova diante de uma perda sem sentido.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-10',
    obra: 'O Idiota',
    voz: 'Ippolit, em sua confissão',
    texto:
      'Para que me servem a sua natureza, o seu parque de Pávlovsk, os seus amanheceres e entardeceres, o seu céu azul e os seus rostos satisfeitos com tudo, se todo esse banquete, que não tem fim, começou por decidir que só eu estava sobrando? De que me vale toda essa beleza, se a cada minuto, a cada segundo, sou obrigado a saber que até esta mosquinha minúscula, que agora zumbe perto de mim num raio de sol, até ela participa de todo esse banquete e desse coro, conhece o seu lugar, ama-o e é feliz, e só eu sou um rejeitado, e só por covardia não quis entender isso até hoje!',
    original:
      'Для чего мне ваша природа, ваш павловский парк, ваши восходы и закаты солнца, ваше голубое небо и ваши вседовольные лица, когда весь этот пир, которому нет конца, начал с того, что одного меня счел за лишнего? Что мне во всей этой красоте, когда я каждую минуту, каждую секунду должен и принужден теперь знать, что вот даже эта крошечная мушка, которая жужжит теперь около меня в солнечном луче, и та даже во всем этом пире и хоре участница, место знает свое, любит его и счастлива, а я один выкидыш, и только по малодушию моему до сих пор не хотел понять это!',
    parte: 'Terceira parte',
    capitulo: 'VII',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-idiota/3-07.txt',
    estados: { ressentimento: 3, solidao: 2, desesperanca: 2 },
    intensidade: 3,
    justificativa:
      'A beleza do mundo ofende quem se sente deixado de fora dele. É a revolta de quem vê a festa pela janela e tem raiva até de uma mosca feliz.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-11',
    obra: 'O Idiota',
    voz: 'Narrador, sobre o príncipe Míchkin',
    texto:
      'Certa vez, num dia claro de sol, ele subiu as montanhas e caminhou por muito tempo com um pensamento que o torturava, mas que não conseguia tomar forma. Diante dele estava o céu brilhante, embaixo o lago, em volta o horizonte luminoso e infinito, que não acabava nunca. Ele ficou muito tempo olhando e se atormentando. Lembrava-se agora de como estendia os braços para aquele azul claro, sem fim, e chorava. O que o torturava era ser completamente estranho a tudo aquilo. Que banquete era aquele, que grande festa de todos os dias era aquela, que não tem fim, que o atrai há muito tempo, desde sempre, desde a infância, e à qual ele não consegue de modo algum se juntar?',
    original:
      'Он раз зашел в горы, в ясный солнечный день, и долго ходил с одною мучительною, но никак не воплощавшеюся мыслию. Пред ним было блестящее небо, внизу озеро, кругом горизонт светлый и бесконечный, которому конца-края нет. Он долго смотрел и терзался. Ему вспомнилось теперь, как простирал он руки свои в эту светлую, бесконечную синеву и плакал. Мучило его то, что всему этому он совсем чужой. Что же это за пир, что ж это за всегдашний великий праздник, которому нет конца и к которому тянет его давно, всегда, с самого детства, и к которому он никак не может пристать.',
    parte: 'Terceira parte',
    capitulo: 'VII',
    tipo: 'fragmento',
    fonte: 'o-idiota/3-07.txt',
    estados: { solidao: 3, angustia: 2, vergonha: 1 },
    intensidade: 2,
    justificativa:
      'A mesma festa do mundo que revolta Ippolit faz Míchkin chorar. É o retrato de quem ama a vida e, ainda assim, se sente estrangeiro nela.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-12',
    obra: 'O Idiota',
    voz: 'Nastássia Filíppovna, em carta a Aglaia',
    texto:
      'É possível amar a todos, todas as pessoas, todos os nossos próximos? Muitas vezes me fiz essa pergunta. Claro que não, e seria até antinatural. No amor abstrato pela humanidade, quase sempre amamos apenas a nós mesmos. Isso é impossível para nós, mas com a senhora é diferente: como poderia não amar alguém, se não pode se comparar a ninguém, se está acima de qualquer ofensa, acima de qualquer indignação pessoal? Só a senhora pode amar sem egoísmo. Só a senhora pode amar não por si mesma, mas por aquele a quem ama.',
    original:
      'Можно ли любить всех, всех людей, всех своих ближних, — я часто задавала себе этот вопрос? Конечно, нет, и даже неестественно. В отвлеченной любви к человечеству любишь почти всегда одного себя. Но это нам невозможно, а вы другое дело: как могли бы вы не любить хоть кого-нибудь, когда вы ни с кем себя не можете сравнивать и когда вы выше всякой обиды, выше всякого личного негодования? Вы одни можете любить без эгоизма, вы одни можете любить не для себя самой, а для того, кого вы любите.',
    parte: 'Terceira parte',
    capitulo: 'X',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-idiota/3-10.txt',
    estados: { amor: 3, vergonha: 2, orgulho: 1 },
    intensidade: 2,
    justificativa:
      'Quem escreve se julga indigna desse amor e por isso o coloca inteiro em outra mulher. A idealização do outro deixa ver a vergonha de si.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-13',
    obra: 'O Idiota',
    voz: 'Narrador',
    texto:
      'Não há nada mais irritante do que ser, por exemplo, rico, de família respeitável, de boa aparência, razoavelmente instruído, nada tolo, até bondoso, e ao mesmo tempo não ter nenhum talento, nenhuma particularidade, nem sequer uma esquisitice, nenhuma ideia própria: ser, sem tirar nem pôr, “como todo mundo”. Riqueza há, mas não a de um Rothschild. A família é honrada, mas nunca se distinguiu em nada. A aparência é boa, mas diz muito pouco. A instrução é decente, mas não se sabe em que usá-la. Inteligência há, mas sem ideias próprias. Coração há, mas sem grandeza. E assim por diante, em todos os sentidos.',
    original:
      'нет ничего досаднее как быть, например, богатым, порядочной фамилии, приличной наружности, недурно образованным, не глупым, даже добрым, и в то же время не иметь никакого таланта, никакой особенности, никакого даже чудачества, ни одной своей собственной идеи, быть решительно «как и все». Богатство есть, но не Ротшильдово; фамилия честная, но ничем никогда себя не ознаменовавшая; наружность приличная, но очень мало выражающая; образование порядочное, но не знаешь, на что его употребить; ум есть, но без своих идей; сердце есть, но без великодушия, и т. д., и т. д. во всех отношениях.',
    parte: 'Quarta parte',
    capitulo: 'I',
    tipo: 'fragmento',
    fonte: 'o-idiota/4-01.txt',
    estados: { orgulho: 3, inquietacao: 2, ressentimento: 1 },
    intensidade: 1,
    justificativa:
      'Com ironia, o narrador descreve o incômodo de não ser ninguém em especial. Toca o orgulho ferido de quem teme ser apenas igual a todo mundo.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'idiota-14',
    obra: 'O Idiota',
    voz: 'O príncipe Míchkin',
    texto:
      'Sabem, eu não entendo como se pode passar por uma árvore e não ser feliz por vê-la. Falar com uma pessoa e não ser feliz por amá-la! Ah, só não sei como dizer isso… Mas quantas coisas há, a cada passo, tão belas que até a pessoa mais perdida as acha belas! Olhem para uma criança, olhem para a aurora de Deus, olhem para a relva, como ela cresce, olhem nos olhos que olham para vocês e os amam…',
    original:
      'Знаете, я не понимаю, как можно проходить мимо дерева и не быть счастливым, что видишь его? Говорить с человеком и не быть счастливым, что любишь его! О, я только не умею высказать… а сколько вещей на каждом шагу таких прекрасных, которые даже самый потерявшийся человек находит прекрасными? Посмотрите на ребенка, посмотрите на божию зарю, посмотрите на травку, как она растет, посмотрите в глаза, которые на вас смотрят и вас любят…',
    parte: 'Quarta parte',
    capitulo: 'VII',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-idiota/4-07.txt',
    estados: { amor: 3, fe: 2, inquietacao: 1 },
    intensidade: 2,
    justificativa:
      'Míchkin fala assim instantes antes de uma crise, com pressa de mostrar aos outros o que vê. Um convite para reparar no que ainda está diante dos olhos.',
    situacao: 'aprovada',
  },
]
