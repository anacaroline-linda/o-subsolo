import type { Passagem } from '../tipos'

const comum = { traducao: 'Tradução própria, do russo' } as const

export const diarioDeUmEscritor: Passagem[] = [
  {
    ...comum,
    id: 'diario-01',
    obra: 'Diário de um Escritor',
    voz: 'Dostoiévski, imaginando um discurso num baile',
    texto:
      'Mas a desgraça de vocês é não saberem como são belos! Sabem que cada um de vocês, se apenas quisesse, poderia agora mesmo fazer felizes todos nesta sala e levar todos consigo? E esse poder existe em cada um de vocês, mas tão escondido no fundo que há muito tempo começou a parecer inacreditável. Será, será mesmo que a idade de ouro só existe em xícaras de porcelana?',
    original:
      'Но беда ваша в том, что вы сами не знаете, как вы прекрасны! Знаете ли, что даже каждый из вас, если б только захотел, то сейчас бы мог осчастливить всех в этой зале и всех увлечь за собой? И эта мощь есть в каждом из вас, но до того глубоко запрятанная, что давно уже стала казаться невероятною. И неужели, неужели золотой век существует лишь на одних фарфоровых чашках?',
    parte: 'Janeiro de 1876, primeiro capítulo',
    capitulo: 'parte IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'diario-de-um-escritor/1876-janeiro-1-04.txt',
    estados: { vergonha: 3, fe: 2, inquietacao: 2 },
    intensidade: 1,
    justificativa:
      'Num salão cheio de gente que se finge interessante, ele imagina dizer a cada um a beleza que esconde. Para quem só consegue se ver pelos defeitos.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'diario-02',
    obra: 'Diário de um Escritor',
    voz: 'Dostoiévski, lembrando os anos de prisão',
    texto:
      'Quando desci da tarimba e olhei em volta, lembro que de repente senti que podia olhar para aqueles infelizes com um olhar completamente diferente, e que de repente, por algum milagre, tinha desaparecido do meu coração todo o ódio, toda a raiva. Fui andando, observando os rostos que encontrava. Esse camponês de cabeça raspada, desonrado, com marcas de ferro no rosto, bêbado, que berra a sua canção rouca, também ele talvez seja aquele mesmo Marei. Afinal, eu não posso olhar para dentro do seu coração.',
    original:
      'когда я сошел с нар и огляделся кругом, помню, я вдруг почувствовал, что могу смотреть на этих несчастных совсем другим взглядом и что вдруг, каким-то чудом, исчезла совсем всякая ненависть и злоба в сердце моем. Я пошел, вглядываясь в встречавшиеся лица. Этот обритый и шельмованный мужик, с клеймами на лице и хмельной, орущий свою пьяную сиплую песню, ведь это тоже, может быть, тот же самый Марей: ведь я же не могу заглянуть в его сердце.',
    parte: 'Fevereiro de 1876, primeiro capítulo',
    capitulo: 'parte III',
    tipo: 'fragmento',
    fonte: 'diario-de-um-escritor/1876-fevereiro-1-03.txt',
    estados: { ressentimento: 3, amor: 3, fe: 2 },
    intensidade: 2,
    justificativa:
      'A lembrança de um gesto de bondade recebido na infância desfaz, de repente, o ódio de um preso. Mostra que o ressentimento também pode ceder.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'diario-03',
    obra: 'Diário de um Escritor',
    voz: 'Dostoiévski, em seu discurso sobre Púchkin',
    texto:
      '“A verdade não está fora de você, e sim em você mesmo. Encontre-se em si, submeta-se a si mesmo, domine-se, e verá a verdade. Essa verdade não está nas coisas, não está fora de você nem em algum lugar além do mar, mas, antes de tudo, no seu próprio trabalho sobre si. Se você vencer a si mesmo, se você se pacificar, ficará livre como nunca imaginou, começará uma grande obra, libertará também os outros e verá a felicidade, porque a sua vida se encherá, e você compreenderá, enfim, o seu povo e a santa verdade dele. A harmonia do mundo não está entre os ciganos nem em lugar nenhum, se você é o primeiro a não merecê-la, se é rancoroso e orgulhoso e exige a vida de graça, sem nem suspeitar que é preciso pagar por ela.”',
    original:
      '«Не вне тебя правда, а в тебе самом; найди себя в себе, подчини себя себе, овладей собой — и узришь правду. Не в вещах эта правда, не вне тебя и не за морем где-нибудь, а прежде всего в твоем собственном труде над собою. Победишь себя, усмиришь себя — и станешь свободен как никогда и не воображал себе, и начнешь великое дело, и других свободными сделаешь, и узришь счастье, ибо наполнится жизнь твоя, и поймешь наконец народ свой и святую правду его. Не у цыган и нигде мировая гармония, если ты первый сам ее недостоин, злобен и горд и требуешь жизни даром, даже и не предполагая, что за нее надобно заплатить».',
    parte: 'Agosto de 1880',
    capitulo: 'segundo capítulo',
    tipo: 'monologo-ou-dialogo',
    fonte: 'diario-de-um-escritor/1880-2.txt',
    estados: { orgulho: 3, inquietacao: 2, fe: 1 },
    intensidade: 2,
    justificativa:
      'Chama de volta quem procura longe o que precisa começar em si. É uma palavra dura para o orgulho, dita com esperança de liberdade.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'diario-04',
    obra: 'Diário de um Escritor',
    voz: 'Dostoiévski, sobre a personagem Tatiana, de Púchkin',
    texto:
      'Mas será que alguém pode fundar a própria felicidade na infelicidade de outro? A felicidade não está só nos prazeres do amor, está também na harmonia mais alta do espírito. Com que acalmar o espírito, se atrás de nós ficou um ato desonesto, impiedoso, desumano? Ela deveria fugir só porque ali está a minha felicidade? Mas que felicidade pode haver, se ela se funda na infelicidade alheia?',
    original:
      'А разве может человек основать свое счастье на несчастье другого? Счастье не в одних только наслаждениях любви, а и в высшей гармонии духа. Чем успокоить дух, если назади стоит нечестный, безжалостный, бесчеловечный поступок? Ей бежать из-за того только, что тут мое счастье? Но какое же может быть счастье, если оно основано на чужом несчастии?',
    parte: 'Agosto de 1880',
    capitulo: 'segundo capítulo',
    tipo: 'monologo-ou-dialogo',
    fonte: 'diario-de-um-escritor/1880-2.txt',
    estados: { culpa: 3, amor: 3, angustia: 1 },
    intensidade: 2,
    justificativa:
      'Põe em palavras um dilema de muitos amores: ser feliz ao custo da dor de alguém. A pergunta fica aberta para quem está diante dessa escolha.',
    situacao: 'aprovada',
  },
]
