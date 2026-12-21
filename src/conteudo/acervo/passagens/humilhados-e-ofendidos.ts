import type { Passagem } from '../tipos'

const comum = { traducao: 'Tradução própria, do russo' } as const

export const humilhadosEOfendidos: Passagem[] = [
  {
    ...comum,
    id: 'humilhados-01',
    obra: 'Humilhados e Ofendidos',
    voz: 'Ivan Petróvitch, narrador',
    texto:
      'É o medo mais pesado, mais torturante, de uma coisa que eu mesmo não consigo definir, uma coisa incompreensível, que não existe na ordem natural, mas que com certeza, talvez neste mesmo minuto, vai se realizar. Como que zombando de todos os argumentos da razão, ela virá até mim e se colocará à minha frente como um fato inegável, horrível, disforme e implacável. Esse medo costuma crescer cada vez mais, apesar de todos os argumentos da razão. No fim, a mente, embora nesses minutos talvez ganhe uma clareza ainda maior, perde toda possibilidade de resistir às sensações. Ninguém a escuta, ela se torna inútil, e essa divisão aumenta ainda mais a angústia assustada da espera.',
    original:
      'Это — самая тяжелая, мучительная боязнь чего-то, чего я сам определить не могу, чего-то непостигаемого и несуществующего в порядке вещей, но что непременно, может быть, сию же минуту, осуществится, как бы в насмешку всем доводам разума придет ко мне и станет передо мною как неотразимый факт, ужасный, безобразный и неумолимый. Боязнь эта возрастает обыкновенно все сильнее и сильнее, несмотря ни на какие доводы рассудка, так что наконец ум, несмотря на то, что приобретает в эти минуты, может быть, еще большую ясность, тем не менее лишается всякой возможности противодействовать ощущениям. Его не слушаются, он становится бесполезен, и это раздвоение еще больше усиливает пугливую тоску ожидания.',
    parte: 'Primeira parte',
    capitulo: 'X',
    tipo: 'fragmento',
    fonte: 'humilhados-e-ofendidos/1-10.txt',
    estados: { angustia: 3, inquietacao: 2, desesperanca: 1 },
    intensidade: 3,
    justificativa:
      'É uma das descrições mais exatas do medo sem objeto: a razão continua lúcida e, mesmo assim, ninguém a escuta. Quem conhece essa espera vai se sentir compreendido.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'humilhados-02',
    obra: 'Humilhados e Ofendidos',
    voz: 'Natacha e Ivan Petróvitch',
    texto:
      '— Mas não vou amaldiçoar ninguém, não posso me arrepender… Foi assim que teve de ser, foi assim que aconteceu… Não, Vânia, agora não é possível. O tempo ainda não chegou.\n— E quando esse tempo vai chegar?\n— Não sei… É preciso, de algum jeito, conquistar de novo, sofrendo, a nossa felicidade futura. Comprá-la com novos tormentos. Tudo se purifica pelo sofrimento… Ah, Vânia, quanta dor há na vida!',
    original:
      'Но я не прокляну никого, я не могу раскаяться… Уж так оно пришлось, так случилось… Нет, Ваня, теперь нельзя. Время еще не пришло. — Когда же придет время? — Не знаю… Надо как-нибудь выстрадать вновь наше будущее счастье; купить его какими-нибудь новыми муками. Страданием все очищается… Ох, Ваня, сколько в жизни боли!',
    parte: 'Primeira parte',
    capitulo: 'XV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'humilhados-e-ofendidos/1-15.txt',
    estados: { amor: 3, culpa: 3, angustia: 2 },
    intensidade: 2,
    justificativa:
      'Ela sabe que feriu o pai e, mesmo assim, não consegue se arrepender de ter amado. A felicidade futura aparece como algo que se paga com dor.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'humilhados-03',
    obra: 'Humilhados e Ofendidos',
    voz: 'Ivan Petróvitch e Natacha',
    texto:
      '— Estou olhando para o seu sorriso, Natacha. Onde foi que você o encontrou? Antes você não sorria assim.\n— E o que há no meu sorriso?\n— Ainda há nele, é verdade, a antiga simplicidade de criança… Mas, quando você sorri, é como se, ao mesmo tempo, alguma coisa doesse com força no seu coração.',
    original:
      'Я смотрю теперь на твою улыбку, Наташа. Где ты взяла ее? У тебя прежде не было такой. — А что же в моей улыбке? — Прежнее детское простодушие, правда, в ней еще есть… Но когда ты улыбаешься, точно в то же время у тебя как-нибудь сильно заболит на сердце.',
    parte: 'Primeira parte',
    capitulo: 'XV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'humilhados-e-ofendidos/1-15.txt',
    estados: { amor: 3, desilusao: 3, angustia: 1 },
    intensidade: 1,
    justificativa:
      'Ele ama em silêncio e percebe o que ninguém mais notou: um sorriso que aprendeu a doer. Uma passagem sobre ver de verdade a pessoa amada.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'humilhados-04',
    obra: 'Humilhados e Ofendidos',
    voz: 'O príncipe Valkóvski, a Ivan Petróvitch',
    texto:
      'Se fosse possível que cada um de nós descrevesse todo o seu avesso, mas sem ter medo de contar não só aquilo que teme dizer e que por nada diria aos outros, não só aquilo que teme dizer aos melhores amigos, mas até aquilo que às vezes teme confessar a si mesmo, então se levantaria no mundo um fedor tão grande que todos nós teríamos de morrer sufocados.',
    original:
      'если б могло быть, чтоб каждый из нас описал всю свою подноготную, но так, чтоб не побоялся изложить не только то, что он боится сказать и ни за что не скажет людям, не только то, что он боится сказать своим лучшим друзьям, но даже и то, в чем боится подчас признаться самому себе, — то ведь на свете поднялся бы тогда такой смрад, что нам бы всем надо было задохнуться.',
    parte: 'Terceira parte',
    capitulo: 'X',
    tipo: 'monologo-ou-dialogo',
    fonte: 'humilhados-e-ofendidos/3-10.txt',
    estados: { vergonha: 3, culpa: 2, desilusao: 1 },
    intensidade: 2,
    justificativa:
      'O cínico diz o que quase todos suspeitam: há algo que escondemos até de nós mesmos. Para quem sente vergonha, há um alívio estranho em saber que ninguém escapa.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'humilhados-05',
    obra: 'Humilhados e Ofendidos',
    voz: 'Ivan Petróvitch, narrador, sobre a menina Nelli',
    texto:
      'Ela foi ofendida, a sua ferida não podia cicatrizar, e era como se ela procurasse de propósito irritar essa ferida com todo aquele mistério, com aquela desconfiança de todos nós. Era como se ela mesma sentisse prazer na própria dor, nesse egoísmo do sofrimento, se é que se pode dizer assim. Essa necessidade de reabrir a dor e de ter prazer nisso eu conseguia entender: é o prazer de muitos humilhados e ofendidos, oprimidos pelo destino e conscientes da injustiça dele.',
    original:
      'она оскорблена, рана ее не могла зажить, и она как бы нарочно старалась растравлять свою рану этой таинственностью, этой недоверчивостью ко всем нам; точно она наслаждалась сама своей болью, этим эгоизмом страдания, если так можно выразиться. Это растравление боли и это наслаждение ею было мне понятно: это наслаждение многих обиженных и оскорбленных, пригнетенных судьбою и сознающих в себе ее несправедливость.',
    parte: 'Quarta parte',
    capitulo: 'IV',
    tipo: 'fragmento',
    fonte: 'humilhados-e-ofendidos/4-04.txt',
    estados: { ressentimento: 3, angustia: 2, vergonha: 2 },
    intensidade: 2,
    justificativa:
      'Entende, sem acusar, por que alguém machucado volta sempre à própria ferida. O “egoísmo do sofrimento” é visto aqui com ternura.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'humilhados-06',
    obra: 'Humilhados e Ofendidos',
    voz: 'Natacha e Ivan Petróvitch',
    texto:
      '— Vânia — disse ela —, Vânia, tudo isso foi um sonho!\n— O que foi um sonho? — perguntei.\n— Tudo, tudo — respondeu ela —, tudo, este ano inteiro. Vânia, por que eu destruí a sua felicidade?\nE nos olhos dela eu li: “Nós poderíamos ter sido felizes juntos para sempre!”',
    original:
      '— Ваня, — сказала она, — Ваня, ведь это был сон! — Что было сон? — спросил я. — Все, все, — отвечала она, — все, за весь этот год. Ваня, зачем я разрушила твое счастье? И в глазах ее я прочел: «Мы бы могли быть навеки счастливы вместе!»',
    parte: 'Epílogo',
    tipo: 'monologo-ou-dialogo',
    fonte: 'humilhados-e-ofendidos/epilogo.txt',
    estados: { desilusao: 3, amor: 2, culpa: 2 },
    intensidade: 2,
    justificativa:
      'O romance termina com a felicidade que não aconteceu. Fala a quem olha para trás e percebe, tarde, quem esteve ao seu lado o tempo todo.',
    situacao: 'aprovada',
  },
]
