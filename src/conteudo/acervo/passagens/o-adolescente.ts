import type { Passagem } from '../tipos'

const comum = { traducao: 'Tradução própria, do russo' } as const

export const oAdolescente: Passagem[] = [
  {
    ...comum,
    id: 'adolescente-01',
    obra: 'O Adolescente',
    voz: 'Arkádi Dolgorúki, sobre a mulher que o fascina',
    texto:
      '“Não sei se a aranha pode odiar a mosca que escolheu e está caçando. Querida mosquinha! Acho que se ama a vítima. Pelo menos, é possível amá-la. Eu mesmo amo a minha inimiga: gosto terrivelmente, por exemplo, de que ela seja tão bela. Gosto terrivelmente, minha senhora, de que seja tão arrogante e majestosa. Se fosse mais mansa, o prazer não seria tanto.”',
    original:
      '«Я не знаю, может ли паук ненавидеть ту муху, которую наметил и ловит? Миленькая мушка! Мне кажется, жертву любят; по крайней мере можно любить. Я же вот люблю моего врага: мне, например, ужасно нравится, что она так прекрасна. Мне ужасно нравится, сударыня, что вы так надменны и величественны: были бы вы посмирнее, не было бы такого удовольствия.',
    parte: 'Primeira parte',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-adolescente/1-03.txt',
    estados: { obsessao: 3, amor: 2, orgulho: 2 },
    intensidade: 3,
    justificativa:
      'O fascínio se disfarça de guerra. Mostra a confusão de quem já não sabe se quer vencer a outra pessoa ou ser visto por ela.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'adolescente-02',
    obra: 'O Adolescente',
    voz: 'Arkádi Dolgorúki',
    texto:
      'Se eu tivesse o poder, pensava eu, nem precisaria dele. Garanto que eu mesmo, por minha própria vontade, ocuparia em toda parte o último lugar. Se eu fosse um Rothschild, andaria com um casaco velho e um guarda-chuva. Que me importaria que me empurrassem na rua, que eu fosse obrigado a correr aos pulinhos pela lama para não ser atropelado pelos cocheiros? A consciência de que era eu, o próprio Rothschild, até me divertiria naquele momento.',
    original:
      'Будь только у меня могущество, рассуждал я, мне и не понадобится оно вовсе; уверяю, что сам, по своей воле, займу везде последнее место. Будь я Ротшильд, я бы ходил в стареньком пальто и с зонтиком. Какое мне дело, что меня толкают на улице, что я принужден перебегать вприпрыжку по грязи, чтоб меня не раздавили извозчики. Сознание, что это я сам Ротшильд, даже веселило бы меня в ту минуту.',
    parte: 'Primeira parte',
    capitulo: 'V',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-adolescente/1-05.txt',
    estados: { orgulho: 3, solidao: 2, ressentimento: 1 },
    intensidade: 1,
    justificativa:
      'É o orgulho de quem prefere ser grande em segredo. O sonho de poder revela, por baixo, o desejo de que os empurrões deixem de doer.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'adolescente-03',
    obra: 'O Adolescente',
    voz: 'Arkádi Dolgorúki, sobre as manhãs de Petersburgo',
    texto:
      '“E se esta névoa se desfizer e subir, será que não vai embora com ela toda esta cidade podre e viscosa? Será que não vai subir com a névoa e desaparecer como fumaça, deixando apenas o antigo pântano finlandês e, no meio dele, talvez, para enfeitar, o cavaleiro de bronze em seu cavalo exausto, de respiração ardente?” Em uma palavra, não consigo exprimir as minhas impressões, porque tudo isso é fantasia, é poesia, enfim, e portanto bobagem. No entanto, muitas vezes me veio e ainda me vem uma pergunta já completamente sem sentido: “Todos eles se agitam e correm de um lado para o outro. Mas quem sabe tudo isso não é o sonho de alguém, e não há aqui nenhuma pessoa verdadeira, real, nenhum ato que tenha acontecido de fato? Alguém vai acordar de repente, alguém que está sonhando tudo isso, e tudo vai desaparecer”.',
    original:
      '«А что, как разлетится этот туман и уйдет кверху, не уйдет ли с ним вместе и весь этот гнилой, склизлый город, подымется с туманом и исчезнет как дым, и останется прежнее финское болото, а посреди его, пожалуй, для красы, бронзовый всадник на жарко дышащем, загнанном коне?» Одним словом, не могу выразить моих впечатлений, потому что всё это фантазия, наконец, поэзия, а стало быть, вздор; тем не менее мне часто задавался и задается один уж совершенно бессмысленный вопрос: «Вот они все кидаются и мечутся, а почем знать, может быть, всё это чей-нибудь сон, и ни одного-то человека здесь нет настоящего, истинного, ни одного поступка действительного? Кто-нибудь вдруг проснется, кому это всё грезится, — и всё вдруг исчезнет».',
    parte: 'Primeira parte',
    capitulo: 'VIII',
    tipo: 'fragmento',
    fonte: 'o-adolescente/1-08.txt',
    estados: { inquietacao: 3, desilusao: 2, solidao: 1 },
    intensidade: 2,
    justificativa:
      'A cidade inteira parece prestes a se desfazer como névoa. Dá forma à estranha sensação de que a vida em volta não é bem real.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'adolescente-04',
    obra: 'O Adolescente',
    voz: 'Arkádi Dolgorúki, à irmã Liza',
    texto:
      'Você, Liza, embora tenha medo da morte, deve ser orgulhosa, ousada, corajosa. Melhor do que eu, muito melhor do que eu! Eu a amo demais, Liza. Ah, Liza! Que a morte venha quando tiver que vir, mas até lá é viver, viver! Vamos ter pena daquela infeliz, mas ainda assim vamos abençoar a vida, não é? Não é?',
    original:
      'Ты, Лиза, хоть и боишься смерти, а, должно быть, гордая, смелая, мужественная. Лучше меня, гораздо лучше меня! Я тебя ужасно люблю, Лиза. Ах, Лиза! Пусть приходит, когда надо, смерть, а пока жить, жить! О той несчастной пожалеем, а жизнь все-таки благословим, так ли? Так ли?',
    parte: 'Primeira parte',
    capitulo: 'X',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-adolescente/1-10.txt',
    estados: { amor: 3, angustia: 2, fe: 1 },
    intensidade: 2,
    justificativa:
      'Depois de uma morte que abalou os dois, um irmão escolhe abençoar a vida. O carinho aqui convive com o medo, sem fingir que ele não existe.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'adolescente-05',
    obra: 'O Adolescente',
    voz: 'Versílov, ao filho Arkádi',
    texto:
      'Meu amigo, amar as pessoas como elas são é impossível. E, no entanto, é um dever. Por isso, faça o bem a elas contendo os seus sentimentos, tapando o nariz e fechando os olhos (isto último é indispensável). Suporte o mal que lhe fizerem sem se zangar, na medida do possível, “lembrando que você também é humano”.',
    original:
      'Друг мой, любить людей так, как они есть, невозможно. И однако же, должно. И потому делай им добро, скрепя свои чувства, зажимая нос и закрывая глаза (последнее необходимо). Переноси от них зло, не сердясь на них по возможности, "памятуя, что и ты человек".',
    parte: 'Segunda parte',
    capitulo: 'I',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-adolescente/2-01.txt',
    estados: { desilusao: 3, amor: 2, orgulho: 2 },
    intensidade: 1,
    justificativa:
      'Um conselho de amor dito por alguém decepcionado com as pessoas. O riso seco não apaga o dever, nem a lembrança de que também somos difíceis de amar.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'adolescente-06',
    obra: 'O Adolescente',
    voz: 'Versílov, imaginando os últimos dias da humanidade',
    texto:
      'E as pessoas compreenderam, de repente, que tinham ficado completamente sozinhas, e sentiram no mesmo instante uma grande orfandade. Meu querido menino, nunca consegui imaginar as pessoas ingratas e embrutecidas. Órfãs, elas logo se apertariam umas contra as outras, mais unidas e com mais amor. Dariam as mãos, compreendendo que agora só elas eram tudo umas para as outras. A grande ideia da imortalidade teria desaparecido, e seria preciso substituí-la. E toda a grande sobra do antigo amor por aquele que era a própria imortalidade se voltaria, em todos, para a natureza, para o mundo, para as pessoas, para cada folhinha de relva. Elas amariam a terra e a vida sem medida, à proporção que fossem tomando consciência de que eram passageiras e finitas, e já com um amor especial, diferente do de antes. Passariam a notar e descobririam na natureza fenômenos e segredos que antes nem supunham, porque a olhariam com novos olhos, com o olhar de quem ama para a pessoa amada. Ao acordar, correriam para se beijar, com pressa de amar, conscientes de que os dias são curtos e de que isso é tudo o que lhes resta.',
    original:
      'И люди вдруг поняли, что они остались совсем одни, и разом почувствовали великое сиротство. Милый мой мальчик, я никогда не мог вообразить себе людей неблагодарными и оглупевшими. Осиротевшие люди тотчас же стали бы прижиматься друг к другу теснее и любовнее; они схватились бы за руки, понимая, что теперь лишь они одни составляют всё друг для друга. Исчезла бы великая идея бессмертия, и приходилось бы заменить ее; и весь великий избыток прежней любви к тому, который и был бессмертие, обратился бы у всех на природу, на мир, на людей, на всякую былинку. Они возлюбили бы землю и жизнь неудержимо и в той мере, в какой постепенно сознавали бы свою проходимость и конечность, и уже особенною, уже не прежнею любовью. Они стали бы замечать и открыли бы в природе такие явления и тайны, каких и не предполагали прежде, ибо смотрели бы на природу новыми глазами, взглядом любовника на возлюбленную. Они просыпались бы и спешили бы целовать друг друга, торопясь любить, сознавая, что дни коротки, что это - всё, что у них остается.',
    parte: 'Terceira parte',
    capitulo: 'VII',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-adolescente/3-07.txt',
    estados: { solidao: 3, amor: 3, fe: 2 },
    intensidade: 2,
    justificativa:
      'Num mundo que perdeu a crença na eternidade, a orfandade aproxima as pessoas. Fala à solidão que, em vez de fechar, faz procurar a mão de alguém.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'adolescente-07',
    obra: 'O Adolescente',
    voz: 'Versílov, à família',
    texto:
      'Sabem, parece que estou me dividindo em dois — disse, olhando para todos nós com o rosto terrivelmente sério e com a mais sincera vontade de se abrir. — É verdade, em pensamento eu me divido, e tenho um medo terrível disso. É como se ao seu lado estivesse o seu duplo. Você é sensato e razoável, mas ele quer porque quer fazer ao seu lado alguma coisa sem sentido, às vezes até uma coisa muito divertida. E de repente você percebe que é você mesmo quem quer fazer essa coisa divertida, sabe Deus por quê. Quer como que sem querer, quer resistindo com todas as forças.',
    original:
      'Знаете, мне кажется, что я весь точно раздваиваюсь, - оглядел он нас всех с ужасно серьезным лицом и с самою искреннею сообщительностью. - Право, мысленно раздваиваюсь и ужасно этого боюсь. Точно подле вас стоит ваш двойник; вы сами умны и разумны, а тот непременно хочет сделать подле вас какую-нибудь бессмыслицу, и иногда превеселую вещь, и вдруг вы замечаете, что это вы сами хотите сделать эту веселую вещь, и бог знает зачем, то есть как-то нехотя хотите, сопротивляясь из всех сил хотите.',
    parte: 'Terceira parte',
    capitulo: 'X',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-adolescente/3-10.txt',
    estados: { angustia: 3, inquietacao: 3, obsessao: 2 },
    intensidade: 3,
    justificativa:
      'Descreve o susto de assistir a si mesmo querendo o que não quer. Dialoga com quem se sente dividido e teme o próprio impulso.',
    situacao: 'aprovada',
  },
]
