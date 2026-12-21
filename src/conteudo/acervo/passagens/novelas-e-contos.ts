import type { Passagem } from '../tipos'

const comum = { traducao: 'Tradução própria, do russo' } as const

export const novelasEContos: Passagem[] = [
  {
    ...comum,
    id: 'duplo-01',
    obra: 'O Duplo',
    voz: 'Narrador, sobre o senhor Goliádkin',
    texto:
      'O senhor Goliádkin não só desejava, agora, fugir de si mesmo: desejava até se aniquilar por completo, não existir, virar pó. Naquele momento, não prestava atenção em nada ao seu redor, não entendia nada do que se passava à sua volta e olhava como se, para ele, não existissem de verdade nem os incômodos da noite de mau tempo, nem o longo caminho, nem a chuva, nem a neve, nem o vento, nem toda a dureza da tempestade.',
    original:
      'господин Голядкин не только желал теперь убежать от себя самого, но даже совсем уничтожиться, не быть, в прах обратиться. В настоящие минуты он не внимал ничему окружающему, не понимая ничего, что вокруг него делается, и смотрел так, как будто бы для него не существовало на самом деле ни неприятностей ненастной ночи, ни долгого пути, ни дождя, ни снега, ни ветра, ни всей крутой непогоды.',
    capitulo: 'V',
    tipo: 'fragmento',
    fonte: 'o-duplo/05.txt',
    estados: { vergonha: 3, angustia: 3, desesperanca: 2 },
    intensidade: 3,
    justificativa:
      'Expulso de uma festa, ele quer fugir da única pessoa de quem não pode fugir. É a vergonha no ponto em que se deseja desaparecer.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'senhoria-01',
    obra: 'A Senhoria',
    voz: 'Narrador, sobre Ordínov',
    texto:
      'Ali ele como que se trancou num mosteiro, como que renunciou ao mundo. Em dois anos, tinha se tornado completamente arredio. Tornou-se arredio sem perceber. Por enquanto, nem lhe passava pela cabeça que existe outra vida, barulhenta, ruidosa, sempre agitada, sempre mutável, sempre chamando, e da qual, cedo ou tarde, ninguém escapa. É verdade que não podia deixar de ter ouvido falar dela, mas não a conhecia e nunca a procurou.',
    original:
      'Там он как будто заперся в монастырь, как будто отрешился от света. Через два года он одичал совершенно. Он одичал, не замечая того; ему покамест и в голову не приходило, что есть другая жизнь — шумная, гремящая, вечно волнующаяся, вечно меняющаяся, вечно зовущая и всегда, рано ли, поздно ли, неизбежная. Он, правда, не мог не слыхать о ней, но не знал и не искал ее никогда.',
    parte: 'Primeira parte',
    capitulo: 'I',
    tipo: 'fragmento',
    fonte: 'a-senhoria/1-01.txt',
    estados: { solidao: 3, obsessao: 2, inquietacao: 1 },
    intensidade: 1,
    justificativa:
      'Um isolamento que se instala devagar, sem decisão e sem alarme. Fala a quem percebe, de repente, há quanto tempo está longe de tudo.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'senhoria-02',
    obra: 'A Senhoria',
    voz: 'O velho Múrin, a Ordínov',
    texto:
      'O homem fraco não se aguenta sozinho! É só lhe dar tudo, e ele mesmo virá e devolverá tudo. Dê a ele metade do reino da terra, experimente, e o que acha que acontece? Ele se encolhe tanto que se esconde na mesma hora dentro do seu sapato. Dê a liberdade a ele, ao homem fraco: ele mesmo vai amarrá-la e trazê-la de volta. Para um coração tolo, nem a liberdade serve!',
    original:
      'слабому человеку одному не сдержаться! Только дай ему все, он сам же придет, все назад отдаст, дай ему полцарства земного в обладание, попробуй — ты думаешь что? Он тебе тут же в башмак тотчас спрячется, так умалится. Дай ему волюшку, слабому человеку, — сам ее свяжет, назад принесет. Глупому сердцу и воля не впрок!',
    parte: 'Segunda parte',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'a-senhoria/2-03.txt',
    estados: { desesperanca: 3, inquietacao: 2, amor: 1 },
    intensidade: 2,
    justificativa:
      'É a voz de quem domina e quer convencer o outro de que não há saída. Incomoda porque toca um medo real: o de não saber o que fazer com a própria liberdade.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'coracao-01',
    obra: 'Um Coração Fraco',
    voz: 'Vássia Chumkov, ao amigo Arkádi',
    texto:
      'Não sou digno desta felicidade! Eu ouço, eu sinto isso. Por que eu? — dizia ele, com a voz cheia de soluços abafados. — O que foi que eu fiz, me diga! Veja quantas pessoas, quantas lágrimas, quanto sofrimento, quanta vida de todo dia, sem nenhuma festa! E eu! Uma moça assim me ama, a mim… Mas você mesmo vai vê-la agora, você mesmo vai apreciar esse coração nobre.',
    original:
      'Я недостоин этого счастия! Я слышу, я чувствую это. За что мне, — говорил он голосом, полным заглушенных рыданий, — что я сделал такое, скажи мне! Посмотри, сколько людей, сколько слез, сколько горя, сколько будничной жизни без праздника! А я! меня любит такая девушка, меня… но ты сам ее увидишь сейчас, сам оценишь это благородное сердце.',
    tipo: 'monologo-ou-dialogo',
    fonte: 'um-coracao-fraco/texto.txt',
    estados: { culpa: 3, amor: 3, angustia: 2 },
    intensidade: 2,
    justificativa:
      'Ele é amado e sente culpa por isso, como se a alegria precisasse ser merecida. Dialoga com quem desconfia de cada coisa boa que recebe.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'coracao-02',
    obra: 'Um Coração Fraco',
    voz: 'Narrador, ao entardecer sobre o rio Nievá',
    texto:
      'Parecia, por fim, que todo esse mundo, com todos os seus moradores, fortes e fracos, com todas as suas moradas, abrigos de mendigos ou palácios dourados, consolo dos poderosos deste mundo, se assemelhava, nessa hora do crepúsculo, a uma visão fantástica, mágica, a um sonho que, por sua vez, logo desapareceria e se desfaria em vapor rumo ao céu azul-escuro.',
    original:
      'Казалось, наконец, что весь этот мир, со всеми жильцами его, сильными и слабыми, со всеми жилищами их, приютами нищих или раззолоченными палатами — отрадой сильных мира сего, в этот сумеречный час походит на фантастическую, волшебную грезу, на сон, который в свою очередь тотчас исчезнет и искурится паром к темно-синему небу.',
    tipo: 'fragmento',
    fonte: 'um-coracao-fraco/texto.txt',
    estados: { desilusao: 3, inquietacao: 3, solidao: 1 },
    intensidade: 1,
    justificativa:
      'Depois de perder o amigo, Arkádi vê a cidade como um sonho prestes a sumir. É o olhar de quem atravessou uma perda e estranha que o mundo continue ali.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'nietotchka-01',
    obra: 'Niétotchka Niezvánova',
    voz: 'Niétotchka, narradora, lembrando a mãe',
    texto:
      'E como pôde nascer em mim tanta dureza contra um ser que sempre sofreu tanto, como a minha mãe? Só agora entendo a vida sofrida que ela teve, e não consigo lembrar dessa mártir sem dor no coração. Mesmo naquele tempo, na época escura da minha estranha infância, na época de um desenvolvimento tão pouco natural dos meus primeiros anos, o meu coração muitas vezes se apertava de dor e de pena, e a inquietação, a perturbação e a dúvida entravam na minha alma. Já então a consciência se revoltava dentro de mim e, muitas vezes, com tormento e sofrimento, eu sentia a minha injustiça com a minha mãe.',
    original:
      'И как могла родиться во мне такая ожесточенность к такому вечно страдавшему существу, как матушка? Только теперь понимаю я ее страдальческую жизнь и без боли в сердце не могу вспомнить об этой мученице. Даже и тогда, в темную эпоху моего чудного детства, в эпоху такого неестественного развития моей первой жизни, часто сжималось мое сердце от боли и жалости, — и тревоги, смущение и сомнение западали в мою душу. Уже и тогда совесть восставала во мне, и часто, с мучением и страданием, я чувствовала несправедливость свою к матушке.',
    capitulo: 'II',
    tipo: 'fragmento',
    fonte: 'nietotchka-niezvanova/texto.txt',
    estados: { culpa: 3, amor: 2, angustia: 1 },
    intensidade: 2,
    justificativa:
      'Só depois de crescida ela entende o quanto a mãe sofria. Fala à culpa tardia de quem foi injusto com alguém que o amava.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'nietotchka-02',
    obra: 'Niétotchka Niezvánova',
    voz: 'O autor de uma antiga carta de despedida',
    texto:
      'Diga: o que eu era diante de você até o momento em que me conheceu? Meu Deus! Já se passaram dois anos, e até hoje estou como que fora de mim. Até hoje não consigo entender que você tenha me amado! Não entendo como chegamos ao ponto em que tudo começou. Você se lembra do que eu era em comparação com você? Eu era digno de você? Com que a conquistei, em que eu me distinguia de modo especial? Antes de você, eu era rude e simples, e a minha aparência era triste e sombria.',
    original:
      'Скажи: что я был перед тобою до той поры, как ты узнала меня? Боже! вот уже два года прошло, и я до сих пор как будто без памяти; я до сих пор не могу понять, что ты меня полюбила! Я не понимаю, как дошло у нас до того, с чего началось. Помнишь ли, что я был в сравнении с тобою? Достоин ли я был тебя, чем я взял, чем я особенно был отличен! До тебя я был груб и прост, вид мой был уныл и угрюм.',
    capitulo: 'VII',
    tipo: 'monologo-ou-dialogo',
    fonte: 'nietotchka-niezvanova/texto.txt',
    estados: { amor: 3, vergonha: 2, solidao: 2 },
    intensidade: 2,
    justificativa:
      'Uma carta de adeus de quem nunca entendeu por que foi amado. O amor aparece ao lado da velha certeza de não estar à altura.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'heroi-01',
    obra: 'O Pequeno Herói',
    voz: 'Narrador, lembrando a infância',
    texto:
      'Há mulheres que são como irmãs de caridade na vida. Diante delas não é preciso esconder nada, pelo menos nada do que está doente e ferido na alma. Quem sofre pode ir até elas com coragem e esperança, sem medo de ser um peso, porque poucos de nós sabem quanto amor infinitamente paciente, quanta compaixão e quanto perdão pode haver em certos corações de mulher. Tesouros inteiros de simpatia, de consolo, de esperança se guardam nesses corações puros, tantas vezes também feridos, porque um coração que ama muito se entristece muito. Mas ali a ferida fica cuidadosamente escondida do olhar curioso, porque a dor profunda, quase sempre, se cala e se esconde.',
    original:
      'Есть женщины, которые точно сестры милосердия в жизни. Перед ними можно ничего не скрывать, по крайней мере ничего, что есть больного и уязвленного в душе. Кто страждет, тот смело и с надеждой иди к ним и не бойся быть в тягость, затем что редкий из нас знает, насколько может быть бесконечно терпеливой любви, сострадания и всепрощения в ином женском сердце. Целые сокровища симпатии, утешения, надежды хранятся в этих чистых сердцах, так часто тоже уязвленных, потому что сердце, которое много любит, много грустит, но где рана бережливо закрыта от любопытного взгляда, затем что глубокое горе всего чаще молчит и таится.',
    tipo: 'fragmento',
    fonte: 'o-pequeno-heroi/texto.txt',
    estados: { amor: 3, solidao: 2, angustia: 1 },
    intensidade: 1,
    justificativa:
      'Retrata quem acolhe a dor dos outros e esconde a sua. Serve a quem precisa de consolo e também a quem costuma consolar em silêncio.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'lamentavel-01',
    obra: 'Uma História Lamentável',
    voz: 'Ivan Ilitch Pralínski, na festa de casamento do subordinado',
    texto:
      '“E de que eles precisam, o que eles querem?… Vejo que estão rindo entre si… Será que é de mim, meu Deus do céu? Mas do que é que eu preciso… o que estou fazendo aqui, por que não vou embora, o que estou querendo?…” Ele pensava isso, e uma vergonha, uma vergonha profunda, insuportável, dilacerava cada vez mais o seu coração.',
    original:
      'И чего им надо, чего они требуют?.. Я вижу, они там пересмеиваются… Уж не надо мной ли, господи боже! Да чего мне-то надо… я-то чего здесь, чего я-то не ухожу, чего добиваюсь?..» Он думал это, и какой-то — стыд, какой-то глубокий, невыносимый стыд все более и более надрывал его сердце.',
    tipo: 'fragmento',
    fonte: 'uma-historia-lamentavel/texto.txt',
    estados: { vergonha: 3, angustia: 2, orgulho: 2 },
    intensidade: 3,
    justificativa:
      'Ele entrou na festa para ser admirado e agora não sabe como sair. O orgulho se desfaz e deixa no lugar uma vergonha que só cresce.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'inverno-01',
    obra: 'Notas de Inverno sobre Impressões de Verão',
    voz: 'Dostoiévski, narrador de sua viagem à Europa',
    texto:
      'Uma personalidade fortemente desenvolvida, plenamente segura do seu direito de ser personalidade, que já não tem nenhum medo por si mesma, não pode fazer de si outra coisa, isto é, não pode ter outro uso, senão entregar-se inteira a todos, para que todos os outros também sejam personalidades igualmente donas de si e felizes. É uma lei da natureza. É para isso que o ser humano, normalmente, se inclina.',
    original:
      'Сильно развитая личность, вполне уверенная в своем праве быть личностью, уже не имеющая за себя никакого страха, ничего не может сделать другого из своей личности, то есть никакого более употребления, как отдать ее всю всем, чтоб и другие все были точно такими же самоправными и счастливыми личностями. Это закон природы; к этому тянет нормально человека.',
    capitulo: 'VI',
    tipo: 'fragmento',
    fonte: 'notas-de-inverno/texto.txt',
    estados: { amor: 3, orgulho: 2, fe: 2 },
    intensidade: 2,
    justificativa:
      'Entregar-se aos outros aparece aqui como sinal de força, e não de anulação. Ajuda a separar o amor que transborda do amor que se perde de si.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'jogador-01',
    obra: 'O Jogador',
    voz: 'Aleksiéi Ivánovitch, narrador',
    texto:
      'Às vezes o pensamento mais louco, o que parece mais impossível, se fixa com tanta força na cabeça que a gente acaba por tomá-lo como algo realizável… Mais ainda: se a ideia se une a um desejo forte, apaixonado, às vezes a gente acaba por tomá-la como algo fatal, necessário, predestinado, como algo que já não pode deixar de existir nem de acontecer!',
    original:
      'иногда самая дикая мысль, самая с виду невозможная мысль, до того сильно укрепляется в голове, что ее принимаешь наконец за что-то осуществимое… Мало того: если идея соединяется с сильным, страстным желанием, то, пожалуй, иной раз примешь ее наконец за нечто фатальное, необходимое, предназначенное, за нечто такое, что уже не может не быть и не случиться!',
    capitulo: 'XIV',
    tipo: 'fragmento',
    fonte: 'o-jogador/14.txt',
    estados: { obsessao: 3, inquietacao: 2 },
    intensidade: 3,
    justificativa:
      'Mostra o instante em que um desejo se convence de que é destino. É assim, por dentro, que uma ideia fixa toma conta.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'jogador-02',
    obra: 'O Jogador',
    voz: 'Aleksiéi Ivánovitch, narrador',
    texto:
      'O que, o que eles podem me dizer de novo, que eu não saiba? E por acaso é disso que se trata? Trata-se do seguinte: basta uma volta da roleta, e tudo muda, e esses mesmos moralistas serão os primeiros (tenho certeza) a vir me cumprimentar com brincadeiras de amigo. E não vão todos me virar as costas, como agora. Ora, que se danem todos! O que sou eu agora? Zero. O que posso ser amanhã? Amanhã posso ressuscitar dos mortos e começar a viver de novo! Posso encontrar em mim o ser humano, enquanto ele ainda não se perdeu!',
    original:
      'Ну что, что могут они мне сказать нового, чего я не знаю? И разве в этом дело? Тут дело в том, что — один оборот колеса и все изменяется, и эти же самые моралисты первые (я в этом уверен) придут с дружескими шутками поздравлять меня. И не будут от меня все так отворачиваться, как теперь. Да наплевать на них на всех! Что я теперь? Zero. Чем могу быть завтра? Я завтра могу из мертвых воскреснуть и вновь начать жить! Человека могу обрести в себе, пока еще он не пропал!',
    capitulo: 'XVII',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-jogador/17.txt',
    estados: { obsessao: 3, desesperanca: 2, orgulho: 2 },
    intensidade: 3,
    justificativa:
      'Ele enxerga a própria ruína e, no mesmo fôlego, promete que amanhã tudo muda. A esperança, aqui, é também a armadilha do vício.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'jogador-03',
    obra: 'O Jogador',
    voz: 'Aleksiéi Ivánovitch, narrador',
    texto:
      'Há alguma coisa de especial na sensação de estar sozinho, em terra estranha, longe da pátria, dos amigos, sem saber o que vai comer hoje, e apostar o último florim, o último, o último mesmo! Ganhei e, vinte minutos depois, saí do cassino com cento e setenta florins no bolso. Isso é um fato! É isso que às vezes pode significar o último florim! E se eu tivesse desanimado naquela hora, se não tivesse ousado me decidir?…',
    original:
      'есть что-то особенное в ощущении, когда один, на чужой стороне, далеко от родины, от друзей и не зная, что сегодня будешь есть, ставишь последний гульден, самый, самый последний! Я выиграл и через двадцать минут вышел из воксала, имея сто семьдесят гульденов в кармане. Это факт-с! Вот что может иногда значить последний гульден! А что, если б я тогда упал духом, если б я не посмел решиться?..',
    capitulo: 'XVII',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-jogador/17.txt',
    estados: { obsessao: 3, solidao: 2, inquietacao: 2 },
    intensidade: 2,
    justificativa:
      'O último florim, longe de casa e de todos, dá a ele a sensação de estar vivo. Fala à obsessão que se alimenta justamente do risco de perder tudo.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'marido-01',
    obra: 'O Eterno Marido',
    voz: 'Narrador, sobre Vieltchanínov',
    texto:
      'Veio-lhe à lembrança a figura, esquecida, completamente esquecida por ele, de um bondoso velhinho, um funcionário, grisalho e engraçado, que ele tinha ofendido um dia, muito tempo atrás, em público, sem sofrer nenhuma consequência, e só por fanfarronice: unicamente para não desperdiçar um trocadilho engraçado e feliz, que lhe trouxe fama e que depois repetiram. Tinha esquecido tanto o fato que nem conseguia lembrar o sobrenome do velhinho, embora toda a cena tenha logo surgido com uma nitidez incompreensível. Lembrou-se vivamente de que o velho defendia a filha, que morava com ele, já passada da idade de casar, e sobre a qual tinham começado a correr certos boatos na cidade. O velhinho quis responder e se zangar, mas de repente desatou a chorar diante de todos, o que até causou certa impressão. Acabaram, por brincadeira, embebedando-o com champanhe e riram à vontade.',
    original:
      'припомнилась ему забытая — и в высочайшей степени забытая им — фигура добренького одного старичка чиновника, седенького и смешного, оскорбленного им когда-то, давным-давно, публично и безнаказанно и единственно из одного фанфаронства: из-за того только, чтоб не пропал даром один смешной и удачный каламбур, доставивший ему славу и который потом повторяли. Факт был до того им забыт, что даже фамилии этого старичка он не мог припомнить, хотя сразу представилась вся обстановка приключения в непостижимой ясности. Он ярко припомнил, что старик тогда заступался за дочь, жившую с ним вместе и засидевшуюся в девках и про которую в городе стали ходить какие-то слухи. Старичок стал было отвечать и сердиться, но вдруг заплакал навзрыд при всем обществе, что произвело даже некоторое впечатление. Кончили тем, что для смеха его напоили тогда шампанским и вдоволь насмеялись.',
    capitulo: 'I',
    tipo: 'fragmento',
    fonte: 'o-eterno-marido/texto.txt',
    estados: { culpa: 3, vergonha: 2, orgulho: 1 },
    intensidade: 2,
    justificativa:
      'Uma crueldade pequena, cometida por vaidade, volta anos depois com todos os detalhes. A memória cobra o que na hora pareceu só uma piada.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'marido-02',
    obra: 'O Eterno Marido',
    voz: 'Vieltchanínov, em pensamento, a Pável Pávlovitch',
    texto:
      'O monstro mais monstruoso é o monstro de sentimentos nobres. Sei disso por experiência própria, Pável Pávlovitch! Para o monstro, a natureza não é uma mãe carinhosa, é uma madrasta. A natureza dá à luz um monstro e, em vez de ter pena dele, ainda o castiga. E faz bem.',
    original:
      'Самый уродливый урод — это урод с благородными чувствами: я это по собственному опыту знаю, Павел Павлович! Природа для урода не нежная мать, а мачеха. Природа родит урода, да вместо того чтоб пожалеть его, его ж и казнит, — да и дельно.',
    capitulo: 'XVI',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-eterno-marido/texto.txt',
    estados: { vergonha: 3, ressentimento: 3, desilusao: 1 },
    intensidade: 2,
    justificativa:
      'Uma ironia amarga sobre sentir com grandeza e não caber na própria imagem. Toca a dor de quem se acha indigno dos sentimentos que tem.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'bobok-01',
    obra: 'Bobók',
    voz: 'Ivan Ivánovitch, narrador',
    texto:
      'O mais inteligente de todos, na minha opinião, é aquele que, ao menos uma vez por mês, chama a si mesmo de tolo. É uma capacidade hoje inaudita! Antes, pelo menos, o tolo sabia uma vez por ano que era tolo, mas agora, nem isso. E embaralharam tanto as coisas que já não se distingue um tolo de um inteligente. Fizeram de propósito.\nLembro-me de uma tirada espanhola, de quando os franceses, há dois séculos e meio, construíram o seu primeiro hospício: “Trancaram todos os seus tolos numa casa à parte para garantir que eles mesmos são inteligentes”. É isso mesmo: trancando o outro no hospício, ninguém prova o próprio juízo. “K. enlouqueceu, então agora nós é que somos inteligentes.” Não, ainda não quer dizer isso.',
    original:
      'Всех умней, по-моему, тот, кто хоть раз в месяц самого себя дураком назовет, — способность ныне неслыханная! Прежде, по крайности, дурак хоть раз в год знал про себя, что он дурак, ну а теперь ни-ни. И до того замешали дела, что дурака от умного не отличишь. Это они нарочно сделали. Припоминается мне испанская острота, когда французы, два с половиною века назад, выстроили у себя первый сумасшедший дом: «Они заперли всех своих дураков в особенный дом, чтобы уверить, что сами они люди умные». Оно и впрямь, тем, что другого запрешь в сумасшедший, своего ума не докажешь. «К. с ума сошел, значит, теперь мы умные». Нет, еще не значит.',
    tipo: 'monologo-ou-dialogo',
    fonte: 'bobok/texto.txt',
    estados: { orgulho: 3, inquietacao: 2, vergonha: 1 },
    intensidade: 1,
    justificativa:
      'Um elogio bem-humorado da dúvida sobre si mesmo. Contra o orgulho das certezas, propõe um remédio modesto: chamar-se de tolo uma vez por mês.',
    situacao: 'aprovada',
  },
]
