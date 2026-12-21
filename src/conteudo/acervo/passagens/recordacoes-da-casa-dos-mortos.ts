import type { Passagem } from '../tipos'

const comum = { traducao: 'Tradução própria, do russo' } as const

export const recordacoesDaCasaDosMortos: Passagem[] = [
  {
    ...comum,
    id: 'mortos-01',
    obra: 'Recordações da Casa dos Mortos',
    voz: 'Goriántchikov, narrador',
    texto:
      'Nas tarimbas, cabiam a mim três tábuas: era esse todo o meu lugar. Nessas mesmas tarimbas, só no nosso alojamento, se acomodavam umas trinta pessoas. No inverno nos trancavam cedo, e era preciso esperar umas quatro horas até que todos dormissem. Até lá, barulho, gritaria, gargalhadas, xingamentos, som de correntes, fumaça e fuligem, cabeças raspadas, rostos marcados a ferro, roupas remendadas, tudo insultado, difamado… Sim, o homem resiste a muita coisa! O homem é um ser que se acostuma a tudo, e penso que essa é a melhor definição dele.',
    original:
      'На нарах у меня было три доски: это было все мое место. На этих же нарах размещалось в одной нашей комнате человек тридцать народу. Зимой запирали рано; часа четыре надо было ждать, пока все засыпали. А до того — шум, гам, хохот, ругательства, звук цепей, чад и копоть, бритые головы, клейменые лица, лоскутные платья, все — обруганное, ошельмованное… да, живуч человек! Человек есть существо ко всему привыкающее, и, я думаю, это самое лучшее его определение.',
    parte: 'Primeira parte',
    capitulo: 'I',
    tipo: 'fragmento',
    fonte: 'recordacoes-da-casa-dos-mortos/1-01.txt',
    estados: { desesperanca: 3, angustia: 2 },
    intensidade: 2,
    justificativa:
      'A frase famosa ganha peso quando se conhece o lugar de onde ela vem. Acostumar-se a tudo é resistência e é também uma tristeza.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'mortos-02',
    obra: 'Recordações da Casa dos Mortos',
    voz: 'Goriántchikov, narrador',
    texto:
      'Eu nunca teria conseguido imaginar o que havia de terrível e torturante em não ficar sozinho nem uma vez, nem por um minuto, durante todos os dez anos da minha prisão. No trabalho, sempre sob escolta. Em casa, com duzentos companheiros. E nem uma vez, nem uma vez sozinho!',
    original:
      'я бы никогда не мог представить себе: что страшного и мучительного в том, что я во все десять лет моей каторги ни разу, ни одной минуты не буду один? На работе всегда под конвоем, дома с двумястами товарищей и ни разу, ни разу — один!',
    parte: 'Primeira parte',
    capitulo: 'I',
    tipo: 'fragmento',
    fonte: 'recordacoes-da-casa-dos-mortos/1-01.txt',
    estados: { solidao: 3, angustia: 3 },
    intensidade: 2,
    justificativa:
      'Ele sofre por nunca ficar só. Lembra que é possível estar cercado de gente, sentir-se isolado e ainda ter saudade de um minuto consigo mesmo.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'mortos-03',
    obra: 'Recordações da Casa dos Mortos',
    voz: 'Goriántchikov, narrador',
    texto:
      'Talvez toda a causa dessa explosão repentina, no homem de quem menos se poderia esperar, seja uma manifestação angustiada e convulsiva da personalidade, uma saudade instintiva de si mesmo, o desejo de se afirmar, de afirmar a sua personalidade humilhada. Esse desejo aparece de repente e chega à raiva, à fúria, ao escurecimento da razão, ao ataque, às convulsões. Talvez seja assim que um homem enterrado vivo, ao acordar no caixão, bate na tampa e se esforça para arrancá-la, embora a razão, é claro, pudesse convencê-lo de que todos os seus esforços serão inúteis. Mas a questão é justamente essa: aqui já não se trata de razão, trata-se de convulsões.',
    original:
      'может быть, вся-то причина этого внезапного взрыва в том человеке, от которого всего менее можно было ожидать его, — это тоскливое, судорожное проявление личности, инстинктивная тоска по самом себе, желание заявить себя, свою приниженную личность, вдруг появляющееся и доходящее до злобы, до бешенства, до омрачения рассудка, до припадка, до судорог. Так, может быть, заживо схороненный в гробу и проснувшийся в нем, колотит в свою крышу и силится сбросить ее, хотя, разумеется, рассудок мог бы убедить его, что все его усилия останутся тщетными. Но в том-то и дело, что тут уж не до рассудка: тут судороги.',
    parte: 'Primeira parte',
    capitulo: 'V',
    tipo: 'fragmento',
    fonte: 'recordacoes-da-casa-dos-mortos/1-05.txt',
    estados: { angustia: 3, ressentimento: 2, vergonha: 2 },
    intensidade: 3,
    justificativa:
      'Procura entender a explosão de quem sempre se calou. Por trás da fúria, vê alguém tentando voltar a ser gente aos próprios olhos.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'mortos-04',
    obra: 'Recordações da Casa dos Mortos',
    voz: 'Goriántchikov, narrador',
    texto:
      'Eu corria para trás dos alojamentos, com Chárik saltando à minha frente e ganindo de alegria, abraçava a cabeça dele e a beijava, beijava, e um sentimento doce e, ao mesmo tempo, dolorosamente amargo me apertava o coração. E lembro que até me agradava pensar, como se eu me gabasse diante de mim mesmo da minha própria dor, que no mundo inteiro só me restava agora um ser que me amasse e fosse apegado a mim, meu amigo, meu único amigo: o meu fiel cão Chárik.',
    original:
      'я спешил за казармы, со скачущим передо мной и визжащим от радости Шариком, обхватывал его голову и целовал, целовал ее, и какое-то сладкое, а вместе с тем и мучительно горькое чувство щемило мне сердце. И помню, мне даже приятно было думать, как будто хвалясь перед собой своей же мукой, что вот на всем свете только и осталось теперь для меня одно существо, меня любящее, ко мне привязанное, мой друг, мой единственный друг — моя верная собака Шарик.',
    parte: 'Primeira parte',
    capitulo: 'VI',
    tipo: 'fragmento',
    fonte: 'recordacoes-da-casa-dos-mortos/1-06.txt',
    estados: { solidao: 3, amor: 3 },
    intensidade: 2,
    justificativa:
      'No lugar mais duro, o afeto cabe em um cachorro. Fala a quem, em um tempo difícil, foi salvo por uma única presença fiel.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'mortos-05',
    obra: 'Recordações da Casa dos Mortos',
    voz: 'Goriántchikov, narrador',
    texto:
      'Todo ser humano, seja quem for e por mais humilhado que esteja, exige, ainda que por instinto, ainda que sem consciência, respeito pela sua dignidade humana. O próprio preso sabe que é um preso, um rejeitado, e conhece o seu lugar diante da autoridade. Mas não há marca de ferro nem corrente que o façam esquecer que é um ser humano. E como ele é, de fato, um ser humano, é preciso tratá-lo humanamente. Meu Deus! Um tratamento humano pode devolver a humanidade até a alguém em quem a imagem de Deus já se apagou há muito tempo.',
    original:
      'Всякий, кто бы он ни был и как бы он ни был унижен, хоть и инстинктивно, хоть бессознательно, а все-таки требует уважения к своему человеческому достоинству. Арестант сам знает, что он арестант, отверженец, и знает свое место перед начальником; но никакими клеймами, никакими кандалами не заставишь забыть его, что он человек. А так как он действительно человек, то, следственно, и надо с ним обращаться по-человечески. Боже мой! да человеческое обращение может очеловечить даже такого, на котором давно уже потускнул образ божий.',
    parte: 'Primeira parte',
    capitulo: 'VIII',
    tipo: 'fragmento',
    fonte: 'recordacoes-da-casa-dos-mortos/1-08.txt',
    estados: { vergonha: 3, orgulho: 2, fe: 1 },
    intensidade: 2,
    justificativa:
      'Afirma uma dignidade que nenhuma humilhação consegue apagar. Dialoga com quem foi rebaixado e precisa lembrar que continua sendo uma pessoa.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'mortos-06',
    obra: 'Recordações da Casa dos Mortos',
    voz: 'Goriántchikov, narrador',
    texto:
      'A tirania é um hábito. Ela tem a capacidade de se desenvolver e acaba se transformando em doença. Afirmo que o melhor dos homens pode, pelo hábito, embrutecer e se insensibilizar até chegar ao nível de uma fera. O sangue e o poder embriagam: crescem a brutalidade e a depravação, e até as coisas mais anormais se tornam acessíveis à mente e ao sentimento e, por fim, doces. No tirano, o homem e o cidadão morrem para sempre, e a volta à dignidade humana, ao arrependimento, à regeneração já se torna quase impossível para ele.',
    original:
      'Тиранство есть привычка; оно одарено развитием, оно развивается, наконец, в болезнь. Я стою на том, что самый лучший человек может огрубеть и отупеть от привычки до степени зверя. Кровь и власть пьянят: развиваются загрубелость, разврат; уму и чувству становятся доступны и, наконец, сладки самые ненормальные явления. Человек и гражданин гибнут в тиране навсегда, а возврат к человеческому достоинству, к раскаянию, к возрождению становится для него уже почти невозможен.',
    parte: 'Segunda parte',
    capitulo: 'III',
    tipo: 'fragmento',
    fonte: 'recordacoes-da-casa-dos-mortos/2-03.txt',
    estados: { orgulho: 3, culpa: 2, desesperanca: 1 },
    intensidade: 2,
    justificativa:
      'Mostra como o poder sobre os outros vicia e deforma quem o exerce. O orgulho que não encontra limite acaba destruindo o próprio dono.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'mortos-07',
    obra: 'Recordações da Casa dos Mortos',
    voz: 'Goriántchikov, narrador',
    texto:
      'Sozinho na alma, eu revia toda a minha vida passada, repassava tudo até os últimos detalhes, refletia sobre o que tinha vivido, julgava a mim mesmo de forma implacável e severa. Em certas horas, até abençoava o destino por ter me enviado essa solidão, sem a qual não teriam existido nem esse julgamento de mim mesmo nem essa revisão severa da vida de antes. E com que esperanças o meu coração bateu naquela época! Eu pensava, eu decidia, eu jurava a mim mesmo que na minha vida futura não haveria mais nem os erros nem as quedas de antes. Tracei para mim um programa de todo o futuro e resolvi segui-lo com firmeza. Renasceu em mim uma fé cega de que eu cumpriria tudo isso e de que podia cumprir…',
    original:
      'Одинокий душевно, я пересматривал всю прошлую жизнь мою, перебирал все до последних мелочей, вдумывался в мое прошедшее, судил себя один неумолимо и строго и даже в иной час благословлял судьбу за то, что она послала мне это уединение, без которого не состоялись бы ни этот суд над собой, ни этот строгий пересмотр прежней жизни. И какими надеждами забилось тогда мое сердце! Я думал, я решил, я клялся себе, что уже не будет в моей будущей жизни ни тех ошибок, ни тех падений, которые были прежде. Я начертал себе программу всего будущего и положил твердо следовать ей. Во мне возродилась слепая вера, что я все это исполню и могу исполнить…',
    parte: 'Segunda parte',
    capitulo: 'IX',
    tipo: 'fragmento',
    fonte: 'recordacoes-da-casa-dos-mortos/2-09.txt',
    estados: { solidao: 3, culpa: 3, fe: 2 },
    intensidade: 2,
    justificativa:
      'A solidão, que era castigo, se torna o lugar de um encontro severo consigo mesmo. Daí nasce a vontade de recomeçar.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'mortos-08',
    obra: 'Recordações da Casa dos Mortos',
    voz: 'Goriántchikov, narrador, no dia da libertação',
    texto:
      'Os grilhões caíram. Eu os levantei… Queria segurá-los na mão, olhar para eles pela última vez. Era como se eu agora me admirasse de que, um instante antes, estivessem nas minhas próprias pernas.\n— Bem, vá com Deus! Vá com Deus! — diziam os presos, com vozes entrecortadas, rudes, mas como que satisfeitas com alguma coisa.\nSim, com Deus! Liberdade, vida nova, ressurreição dos mortos… Que minuto glorioso!',
    original:
      'Кандалы упали. Я поднял их… Мне хотелось подержать их в руке, взглянуть на них в последний раз. Точно я дивился теперь, что они сейчас были на моих же ногах. — Ну, с богом! с богом! — говорили арестанты отрывистыми, грубыми, но как будто чем-то довольными голосами. Да, с богом! Свобода, новая жизнь, воскресенье из мертвых… Экая славная минута!',
    parte: 'Segunda parte',
    capitulo: 'X',
    tipo: 'fragmento',
    fonte: 'recordacoes-da-casa-dos-mortos/2-10.txt',
    estados: { fe: 3, inquietacao: 2, desesperanca: 1 },
    intensidade: 3,
    justificativa:
      'As correntes caem e ele ainda quer segurá-las por um instante. Quem está saindo de um tempo longo e difícil conhece essa mistura de espanto e alegria.',
    situacao: 'aprovada',
  },
]
