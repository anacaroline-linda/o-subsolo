import type { Passagem } from '../tipos'

const comum = {
  obra: 'Noites Brancas',
  voz: 'O sonhador, narrador',
  traducao: 'Tradução própria, do russo',
  fonte: 'noites-brancas/texto.txt',
  situacao: 'aprovada',
} as const

export const noitesBrancas: Passagem[] = [
  {
    ...comum,
    id: 'noites-01',
    texto:
      'Desde a manhã, uma tristeza estranha me atormentava. De repente, tive a impressão de que todos me abandonavam, sozinho como eu era, e de que todos se afastavam de mim.',
    original:
      'С самого утра меня стала мучить какая-то удивительная тоска. Мне вдруг показалось, что меня, одинокого, все покидают и что все от меня отступаются.',
    capitulo: 'Primeira noite',
    tipo: 'fragmento',
    estados: { solidao: 3, angustia: 3 },
    intensidade: 1,
    justificativa:
      'Capta a tristeza que chega sem motivo e, sem prova alguma, convence de que fomos deixados para trás.',
  },
  {
    ...comum,
    id: 'noites-02',
    texto:
      'E você se pergunta de novo: o que foi que você fez com os seus anos? Onde enterrou o seu melhor tempo? Você viveu ou não? Olhe, você diz a si mesmo, olhe como o mundo vai ficando frio. Mais alguns anos vão passar. Depois deles virá a solidão sombria, virá a velhice trêmula, de bengala, e, atrás delas, a tristeza e o desânimo. Seu mundo de fantasia vai perder a cor. Seus sonhos vão morrer, murchar e cair, como as folhas amarelas das árvores…',
    original:
      'И опять спрашиваешь себя: что же ты сделал с своими годами? куда ты схоронил свое лучшее время? Ты жил или нет? Смотри, говоришь себе, смотри, как на свете становится холодно. Еще пройдут годы, и за ними придет угрюмое одиночество, придет с клюкой трясучая старость, а за ними тоска и уныние. Побледнеет твой фантастический мир, замрут, увянут мечты твои и осыплются, как желтые листья с деревьев…',
    capitulo: 'Segunda noite',
    tipo: 'monologo-ou-dialogo',
    estados: { desilusao: 3, solidao: 2, desesperanca: 2, angustia: 1 },
    intensidade: 3,
    justificativa:
      'É a pergunta de quem percebe o tempo que passou enquanto apenas sonhava, e teme que já seja tarde.',
  },
  {
    ...comum,
    id: 'noites-03',
    voz: 'Nástienka',
    texto:
      'Escute: por que não somos todos como irmãos? Por que até a melhor das pessoas parece sempre esconder alguma coisa da outra, e se cala? Por que não dizer logo, sem rodeios, o que se tem no coração, quando a gente sabe que não vai falar ao vento? Em vez disso, cada um parece mais duro do que é. É como se todos tivessem medo de ferir os próprios sentimentos ao mostrá-los cedo demais…',
    original:
      'Послушайте, зачем мы все не так, как бы братья с братьями? Зачем самый лучший человек всегда как будто что-то таит от другого и молчит от него? Зачем прямо, сейчас, не сказать что есть на сердце, коли знаешь, что не на ветер свое слово скажешь? А то всякий так смотрит, как будто он суровее, чем он есть на самом деле, как будто все боятся оскорбить свои чувства, коли очень скоро выкажут их…',
    capitulo: 'Terceira noite',
    tipo: 'monologo-ou-dialogo',
    estados: { solidao: 3, amor: 2, vergonha: 2 },
    intensidade: 1,
    justificativa:
      'Aponta uma solidão que existe mesmo entre pessoas próximas: a do que se sente e não se diz, por medo de parecer frágil.',
  },
  {
    ...comum,
    id: 'noites-04',
    texto:
      'Como a alegria e a felicidade tornam uma pessoa bela! Como o coração ferve de amor! A gente tem vontade de derramar todo o seu coração em outro coração. Quer que tudo seja alegre, que tudo ria.',
    original:
      'как радость и счастие делают человека прекрасным! как кипит сердце любовью! Кажется, хочешь излить всё свое сердце в другое сердце, хочешь, чтоб всё было весело, всё смеялось.',
    capitulo: 'Terceira noite',
    tipo: 'fragmento',
    estados: { amor: 3 },
    intensidade: 2,
    justificativa:
      'O amor em seu transbordamento, antes de qualquer medo: a vontade de que o mundo inteiro participe da própria alegria.',
  },
  {
    ...comum,
    id: 'noites-05',
    texto:
      'Que o seu céu seja claro! Que o seu sorriso querido seja luminoso e sereno! E que você seja abençoada pelo minuto de alegria e felicidade que deu a outro coração, solitário e agradecido! Meu Deus! Um minuto inteiro de felicidade! Será que isso é pouco, mesmo para uma vida humana inteira?…',
    original:
      'Да будет ясно твое небо, да будет светла и безмятежна милая улыбка твоя, да будешь ты благословенна за минуту блаженства и счастия, которое ты дала другому, одинокому, благодарному сердцу! Боже мой! Целая минута блаженства! Да разве этого мало хоть бы и на всю жизнь человеческую?..',
    capitulo: 'A manhã',
    tipo: 'monologo-ou-dialogo',
    estados: { amor: 3, desilusao: 2, solidao: 2 },
    intensidade: 3,
    justificativa:
      'Ele acaba de perder quem ama e escolhe agradecer em vez de acusar. Dialoga com quem precisa se despedir sem transformar o amor em mágoa.',
  },
]
