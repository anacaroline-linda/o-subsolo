import type { Passagem } from '../tipos'

const comum = { traducao: 'Tradução própria, do russo' } as const

export const gentePobre: Passagem[] = [
  {
    ...comum,
    id: 'gente-01',
    obra: 'Gente Pobre',
    voz: 'Varvara Dobrossiólova, em seu caderno',
    texto:
      'As lembranças, alegres ou amargas, sempre torturam. Pelo menos comigo é assim. Mas até essa tortura é doce. E quando o coração fica pesado, dolorido, aflito, triste, então as lembranças o refrescam e lhe dão vida, como as gotas de orvalho, numa noite úmida depois de um dia quente, refrescam e dão vida à pobre flor murcha, queimada pelo calor do dia.',
    original:
      'Воспоминания, радостные ли, горькие ли, всегда мучительны; по крайней мере так у меня; но и мучение это сладостно. И когда сердцу становится тяжело, больно, томительно, грустно, тогда воспоминания свежат и живят его, как капли росы в влажный вечер, после жаркого дня, свежат и живят бедный, чахлый цветок, сгоревший от зноя дневного.',
    capitulo: 'Caderno de Varvara, junho',
    tipo: 'fragmento',
    fonte: 'gente-pobre/caderno-de-varvara-3.txt',
    estados: { desilusao: 3, solidao: 2, amor: 1 },
    intensidade: 1,
    justificativa:
      'Sobre a saudade que machuca e, ao mesmo tempo, sustenta. Combina com quem volta ao passado porque o presente anda seco demais.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'gente-02',
    obra: 'Gente Pobre',
    voz: 'Makar Diévuchkin, em carta a Varvara',
    texto:
      'A menininha, a filha, está de pé, encostada no caixão, e tão tristonha, pobrezinha, tão pensativa! Não gosto, minha querida Várienka, quando uma criança fica pensativa. É ruim de ver! Uma boneca de trapos está no chão, ao lado dela, e ela não brinca. Está com o dedinho nos lábios, parada, sem se mexer. A dona da casa lhe deu um docinho. Ela pegou, mas não comeu. É triste, Várienka, não é?',
    original:
      'Маленькая девочка, дочка, стоит прислонившись к гробу, да такая, бедняжка, скучная, задумчивая! А не люблю я, маточка, Варенька, когда ребёнок задумывается; смотреть неприятно! Кукла какая-то из тряпок на полу возле неё лежит, — не играет; на губах пальчик держит; стоит себе — не пошевелится. Ей хозяйка конфетку дала; взяла, а не ела. Грустно, Варенька — а?',
    capitulo: 'Carta de 22 de junho',
    tipo: 'fragmento',
    fonte: 'gente-pobre/junho-22.txt',
    estados: { angustia: 3, amor: 2, desesperanca: 2 },
    intensidade: 2,
    justificativa:
      'Uma cena de luto vista por alguém que não sabe o que fazer com tanta tristeza. O doce guardado na mão da menina diz o que as palavras não alcançam.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'gente-03',
    obra: 'Gente Pobre',
    voz: 'Makar Diévuchkin, em carta a Varvara',
    texto:
      'Mas este livro a gente lê como se o tivesse escrito. É como se alguém tivesse pegado, por assim dizer, o meu próprio coração, seja ele como for, virado do avesso diante das pessoas e descrito tudo em detalhes. É isso! E é uma coisa simples, meu Deus. Ora, eu mesmo escreveria assim, por que não escreveria? Pois eu sinto a mesma coisa, exatamente como está no livro, e eu próprio já estive às vezes em situações iguais às desse Samson Výrin, digamos, coitado. E quantos Samsons Výrins andam por aí entre nós, pobres sofredores como ele!',
    original:
      'а это читаешь, — словно сам написал, точно это, примерно говоря, моё собственное сердце, какое уж оно там ни есть, взял его, людям выворотил изнанкой, да и описал всё подробно — вот как! Да и дело-то простое, Бог мой; да чего! право, и я так же бы написал; отчего же бы и не написал? Ведь я то же самое чувствую, вот совершенно так, как и в книжке, да я и сам в таких же положениях подчас находился, как, примерно сказать, этот Самсон-то Вырин, бедняга. Да и сколько между нами-то ходит Самсонов Выриных, таких же горемык сердечных!',
    capitulo: 'Carta de 1º de julho',
    tipo: 'monologo-ou-dialogo',
    fonte: 'gente-pobre/julho-01.txt',
    estados: { solidao: 3, inquietacao: 1, amor: 2 },
    intensidade: 1,
    justificativa:
      'Um homem simples descobre a própria vida dentro de um livro. É a companhia que a literatura oferece a quem pensava sentir tudo sozinho.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'gente-04',
    obra: 'Gente Pobre',
    voz: 'Varvara Dobrossiólova, em carta a Makar',
    texto:
      'A infelicidade é uma doença contagiosa. Os infelizes e os pobres precisam se afastar uns dos outros, para não se contagiarem ainda mais. Eu lhe trouxe infelicidades que o senhor nunca tinha conhecido antes, em sua vida modesta e isolada. Tudo isso me tortura e me mata.',
    original:
      'несчастие — заразительная болезнь. Несчастным и бедным нужно сторониться друг от друга, чтоб еще более не заразиться. Я принесла вам такие несчастия, которых вы и не испытывали прежде в вашей скромной и уединенной жизни. Всё это мучит и убивает меня.',
    capitulo: 'Carta de 27 de julho',
    tipo: 'monologo-ou-dialogo',
    fonte: 'gente-pobre/julho-27.txt',
    estados: { culpa: 3, solidao: 2, desesperanca: 2 },
    intensidade: 2,
    justificativa:
      'Ela acredita que a sua dor contamina quem se aproxima. Dialoga com a culpa de quem se afasta dos outros para não ser um peso.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'gente-05',
    obra: 'Gente Pobre',
    voz: 'Makar Diévuchkin, em carta a Varvara',
    texto:
      'Os pobres são cheios de melindres, a natureza já os fez assim. Eu já sentia isso antes e agora senti ainda mais. Ele, o homem pobre, é exigente. Olha o mundo de Deus de outro jeito, espia de lado cada pessoa que passa, lança em volta um olhar constrangido e presta atenção em cada palavra, para saber se não estão falando dele. Será que estão dizendo: por que ele é tão sem graça? O que será que ele está sentindo? Como será visto deste lado, como será visto daquele?',
    original:
      'Бедные люди капризны, — это уж так от природы устроено. Я это и прежде чувствовал, а теперь еще больше почувствовал. Он, бедный-то человек, он взыскателен; он и на свет-то божий иначе смотрит, и на каждого прохожего косо глядит, да вокруг себя смущенным взором поводит, да прислушивается к каждому слову, — дескать, не про него ли там что говорят? Что вот, дескать, что же он такой неказистый? что бы он такое именно чувствовал? что вот, например, каков он будет с этого боку, каков будет с того боку?',
    capitulo: 'Carta de 1º de agosto',
    tipo: 'monologo-ou-dialogo',
    fonte: 'gente-pobre/agosto-01.txt',
    estados: { vergonha: 3, angustia: 2, ressentimento: 1 },
    intensidade: 2,
    justificativa:
      'Descreve a vergonha que faz imaginar olhares e cochichos em toda parte. Quem se sente observado conhece esse cansaço.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'gente-06',
    obra: 'Gente Pobre',
    voz: 'Makar Diévuchkin, em carta a Varvara',
    texto:
      'Ao conhecê-la, comecei, em primeiro lugar, a conhecer melhor a mim mesmo, e comecei a amá-la. Antes da senhora, meu anjo, eu era sozinho e era como se dormisse, e não vivesse no mundo. Eles, os malvados, diziam que até a minha figura era indecente e tinham nojo de mim, e eu também passei a ter nojo de mim. Diziam que eu era burro, e eu pensava mesmo que era burro. Mas, quando a senhora me apareceu, iluminou toda a minha vida escura, e o meu coração e a minha alma se iluminaram, e encontrei paz, e soube que não sou pior do que os outros. É só que não brilho em nada, não tenho lustro, não tenho modos, mas, ainda assim, sou um ser humano, no coração e nos pensamentos sou um ser humano.',
    original:
      'Узнав вас, я стал, во-первых, и самого себя лучше знать и вас стал любить; а до вас, ангельчик мой, я был одинок и как будто спал, а не жил на свете. Они, злодеи-то мои, говорили, что даже и фигура моя неприличная, и гнушались мною, ну, и я стал гнушаться собою; говорили, что я туп, я и в самом деле думал, что я туп, а как вы мне явились, то вы всю мою жизнь осветили темную, так что и сердце и душа моя осветились, и я обрел душевный покой и узнал, что и я не хуже других; что только так, не блещу ничем, лоску нет, тону нет, но все-таки я человек, что сердцем и мыслями я человек.',
    capitulo: 'Carta de 21 de agosto',
    tipo: 'monologo-ou-dialogo',
    fonte: 'gente-pobre/agosto-21.txt',
    estados: { amor: 3, vergonha: 3, solidao: 2 },
    intensidade: 2,
    justificativa:
      'Ele tinha aprendido a se ver com os olhos de quem o desprezava. O afeto de uma pessoa bastou para lhe devolver o próprio valor.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'gente-07',
    obra: 'Gente Pobre',
    voz: 'Varvara Dobrossiólova, lembrando a infância',
    texto:
      'Eu gostava tanto do outono, do fim do outono, quando o trigo já foi recolhido e todos os trabalhos terminaram, quando nas casas já começam os serões e todos já esperam o inverno. Então tudo fica mais escuro, o céu se fecha em nuvens, as folhas amarelas se estendem em trilhas na beira do bosque nu, e o bosque fica azul, fica negro, sobretudo ao anoitecer, quando desce uma névoa úmida e as árvores surgem da névoa como gigantes, como fantasmas disformes e medonhos. Às vezes eu me atrasava no passeio, ficava para trás, ia sozinha, apressada, e que medo! Eu tremia como uma folha. Pensava: daqui a pouco alguém assustador vai espiar de trás daquele tronco oco. E, enquanto isso, o vento passava pelo bosque, zunia, roncava, uivava como um lamento, arrancava uma nuvem de folhas dos galhos secos e as fazia girar no ar. E atrás delas, num bando longo, largo e barulhento, com um grito selvagem e agudo, passavam os pássaros, e o céu escurecia, todo coberto por eles.',
    original:
      'Я так любила осень, — позднюю осень, когда уже уберут хлеба, окончат все работы, когда уже в избах начнутся посиделки, когда уже все ждут зимы. Тогда всё становится мрачнее, небо хмурится облаками, желтые листья стелятся тропами по краям обнаженного леса, а лес синеет, чернеет, — особенно вечером, когда спустится сырой туман и деревья мелькают из тумана, как великаны, как безобразные, страшные привидения. Запоздаешь, бывало, на прогулке, отстанешь от других, идешь одна, спешишь, — жутко! Сама дрожишь как лист; вот, думаешь, того и гляди выглянет кто-нибудь страшный из-за этого дупла; между тем ветер пронесется по лесу, загудит, зашумит, завоет так жалобно, сорвет тучу листьев с чахлых веток, закрутит ими по воздуху, и за ними длинною, широкою, шумною стаей, с диким пронзительным криком, пронесутся птицы, так что небо чернеет и всё застилается ими.',
    capitulo: 'Carta de 3 de setembro',
    tipo: 'fragmento',
    fonte: 'gente-pobre/setembro-03.txt',
    estados: { inquietacao: 3, angustia: 1, solidao: 1 },
    intensidade: 1,
    justificativa:
      'Um medo de infância lembrado com carinho. Para a inquietação que chega ao anoitecer, quando tudo parece mais vivo e mais estranho.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'gente-08',
    obra: 'Gente Pobre',
    voz: 'Makar Diévuchkin, em carta a Varvara',
    texto:
      'Cheguei a abrir a boca para alguma coisa. Quis pedir perdão, mas não consegui. Fugir, não ousei nem tentar. E foi então… então, minha querida, que aconteceu uma coisa tal que ainda agora mal seguro a pena, de tanta vergonha. O meu botão, que o diabo o carregue, o botão que estava pendurado por um fiozinho, de repente se soltou, saltou, quicou (pelo visto, esbarrei nele sem querer), tilintou, rolou e foi direto, direto mesmo, o maldito, para os pés de Sua Excelência, e isso no meio do silêncio geral! E foi essa toda a minha defesa, todo o meu pedido de desculpas, toda a minha resposta, tudo o que eu pretendia dizer a Sua Excelência!',
    original:
      'Я раскрыл было рот для чего-то. Хотел было прощения просить, да не мог, убежать — покуситься не смел, и тут… тут, маточка, такое случилось, что я и теперь едва перо держу от стыда. Моя пуговка — ну ее к бесу — пуговка, что висела у меня на ниточке, — вдруг сорвалась, отскочила, запрыгала (я, видно, задел ее нечаянно), зазвенела, покатилась и прямо, так-таки прямо, проклятая, к стопам его превосходительства, и это посреди всеобщего молчания! Вот и всё было мое оправдание, всё извинение, весь ответ, всё, что я собирался сказать его превосходительству!',
    capitulo: 'Carta de 9 de setembro',
    tipo: 'fragmento',
    fonte: 'gente-pobre/setembro-09.txt',
    estados: { vergonha: 3, angustia: 2 },
    intensidade: 3,
    justificativa:
      'Um botão que cai diante do chefe vira a queda de um homem inteiro. A cena é quase cômica e, por isso mesmo, reconhece o tamanho que a vergonha pode ter.',
    situacao: 'aprovada',
  },
]
