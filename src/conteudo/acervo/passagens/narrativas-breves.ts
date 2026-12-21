import type { Passagem } from '../tipos'

const comum = {
  traducao: 'Tradução própria, do russo',
  situacao: 'aprovada',
} as const

export const narrativasBreves: Passagem[] = [
  {
    ...comum,
    id: 'criatura-01',
    obra: 'Uma Criatura Dócil',
    voz: 'O dono da casa de penhores, narrador',
    texto:
      'Sou mestre em falar calado. Passei a vida inteira falando calado e vivi comigo mesmo, em silêncio, tragédias inteiras. Ah, eu também fui infeliz! Fui rejeitado por todos, rejeitado e esquecido. E ninguém, ninguém sabe disso!',
    original:
      'А я мастер молча говорить, я всю жизнь мою проговорил молча и прожил сам с собою целые трагедии молча. О, ведь и я же был несчастлив! Я был выброшен всеми, выброшен и забыт, и никто-то, никто-то этого не знает!',
    parte: 'Primeiro capítulo',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'uma-criatura-docil/1-03.txt',
    estados: { orgulho: 3, ressentimento: 3, solidao: 2 },
    intensidade: 2,
    justificativa:
      'O silêncio orgulhoso de quem espera que adivinhem a sua dor e se ressente porque ninguém a percebeu.',
  },
  {
    ...comum,
    id: 'criatura-02',
    obra: 'Uma Criatura Dócil',
    voz: 'O dono da casa de penhores, narrador',
    texto:
      'As pessoas estão sozinhas na terra: essa é a desgraça! “Há alguém vivo neste campo?”, grita o herói das lendas russas. Eu, que não sou herói, também grito, e ninguém responde.',
    original:
      'Люди на земле одни — вот беда! «Есть ли в поле жив человек?» — кричит русский богатырь. Кричу и я, не богатырь, и никто не откликается.',
    parte: 'Segundo capítulo',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'uma-criatura-docil/2-04.txt',
    estados: { solidao: 3, desesperanca: 3, culpa: 1 },
    intensidade: 3,
    justificativa:
      'É dito depois de uma perda sem volta. A solidão deixa de ser um sentimento e parece a própria condição do mundo.',
  },
  {
    ...comum,
    id: 'sonho-01',
    obra: 'O Sonho de um Homem Ridículo',
    voz: 'O homem ridículo, narrador',
    texto:
      'De repente, senti que para mim tanto fazia se o mundo existisse ou se não houvesse nada em lugar nenhum. Comecei a perceber e a sentir, com todo o meu ser, que não havia nada ao meu redor. No começo, ainda me parecia que antes, pelo menos, tinha havido muita coisa. Depois compreendi que antes também não houve nada: era só uma impressão, não sei por quê. Pouco a pouco, me convenci de que também nunca haverá nada.',
    original:
      'Я вдруг почувствовал, что мне все равно было бы, существовал ли бы мир или если б нигде ничего не было. Я стал слышать и чувствовать всем существом моим, что ничего при мне не было. Сначала мне все казалось, что зато было многое прежде, но потом я догадался, что и прежде ничего тоже не было, а только почему-то казалось. Мало-помалу я убедился, что и никогда ничего не будет.',
    capitulo: 'I',
    tipo: 'fragmento',
    fonte: 'o-sonho-de-um-homem-ridiculo/texto.txt',
    estados: { desesperanca: 3, inquietacao: 2, angustia: 2 },
    intensidade: 2,
    justificativa:
      'Descreve a indiferença que apaga o presente, o passado e o futuro. No mesmo conto, é desse vazio que o narrador voltará transformado.',
  },
  {
    ...comum,
    id: 'sonho-02',
    obra: 'O Sonho de um Homem Ridículo',
    voz: 'O homem ridículo, narrador',
    texto:
      'Porque eu vi a verdade. Eu vi e sei que as pessoas podem ser belas e felizes sem perder a capacidade de viver na terra. Não quero e não posso acreditar que o mal seja o estado normal das pessoas.',
    original:
      'Потому что я видел истину, я видел и знаю, что люди могут быть прекрасны и счастливы, не потеряв способности жить на земле. Я не хочу и не могу верить, чтобы зло было нормальным состоянием людей.',
    capitulo: 'V',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-sonho-de-um-homem-ridiculo/texto.txt',
    estados: { fe: 3, amor: 1, desesperanca: 1 },
    intensidade: 2,
    justificativa:
      'A fé de quem já esteve no fundo e voltou. Não é ingenuidade: é uma recusa, consciente, de aceitar o mal como natural.',
  },
  {
    ...comum,
    id: 'criatura-03',
    obra: 'Uma Criatura Dócil',
    voz: 'O dono da casa de penhores, narrador',
    texto:
      'A generosidade barata é sempre fácil. Até dar a vida é barato, porque aí é só o sangue que ferve, são as forças que sobram, é a vontade apaixonada de beleza! Não, experimentem um ato de generosidade difícil, quieto, silencioso, sem brilho, coberto de calúnia, em que há muito sacrifício e nem uma gota de glória, em que você, homem radiante, é apresentado a todos como um canalha, quando é mais honesto do que todas as pessoas da terra. Vamos, experimentem um ato assim. Não, os senhores vão recusar!',
    original:
      'Дешевое великодушие всегда легко, и даже отдать жизнь — и это дешево, потому что тут только кровь кипит и сил избыток, красоты страстно хочется! Нет, возьмите-ка подвиг великодушия, трудный, тихий, неслышный, без блеску, с клеветой, где много жертвы и ни капли славы, — где вы, сияющий человек, пред всеми выставлены подлецом, тога как вы честнее всех людей на земле, — ну-тка, попробуйте-ка этот подвиг, нет-с, откажетесь!',
    parte: 'Primeiro capítulo',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'uma-criatura-docil/1-03.txt',
    estados: { orgulho: 3, ressentimento: 2, solidao: 1 },
    intensidade: 2,
    justificativa:
      'Há verdade no que ele diz sobre o bem feito sem plateia. Há também o orgulho de quem usa o próprio sacrifício como acusação.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'criatura-04',
    obra: 'Uma Criatura Dócil',
    voz: 'O dono da casa de penhores, narrador',
    texto:
      'Eu queria que ela ficasse diante de mim em súplica, por causa dos meus sofrimentos, e eu merecia isso. Ah, sempre fui orgulhoso, sempre quis tudo ou nada! E foi justamente porque não aceito meia felicidade, porque quis tudo, foi justamente por isso que me vi obrigado a agir assim: “Adivinhe você mesma e dê valor!” Porque, concordem, se eu mesmo começasse a explicar e a dar pistas a ela, a me curvar e a pedir respeito, seria o mesmo que pedir esmola…',
    original:
      'Я хотел, чтоб она стояла предо мной в мольбе за мои страдания — и я стоил того. О, я всегда был горд, я всегда хотел или всего, или ничего! Вот именно потому, что я не половинщик в счастье, а всего захотел, — именно потому я и вынужден был так поступить тогда: «Дескать, сама догадайся и оцени!» Потому что, согласитесь, ведь если б я сам начал ей объяснять и подсказывать, вилять и уважения просить, — так ведь я всё равно что просил бы милостыни...',
    parte: 'Primeiro capítulo',
    capitulo: 'III',
    tipo: 'monologo-ou-dialogo',
    fonte: 'uma-criatura-docil/1-03.txt',
    estados: { orgulho: 3, solidao: 2, amor: 2 },
    intensidade: 2,
    justificativa:
      'Ele quer ser compreendido sem pedir, e chama isso de dignidade. Quem já esperou que o outro adivinhasse conhece o preço desse silêncio.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'criatura-05',
    obra: 'Uma Criatura Dócil',
    voz: 'O dono da casa de penhores, diante da mulher morta',
    texto:
      'Cega, cega! Está morta, não ouve! Você não sabe com que paraíso eu a teria cercado. O paraíso estava na minha alma, eu o teria plantado ao seu redor! Está bem, você não me amaria, e que fosse assim, que mal havia? Tudo seria assim mesmo, tudo ficaria assim. Você só me contaria as coisas como a um amigo, e nós nos alegraríamos e riríamos com alegria, olhando nos olhos um do outro.',
    original:
      'Слепая, слепая! Мертвая, не слышит! Не знаешь ты, каким бы раем я оградил тебя. Рай был у меня в душе, я бы насадил его кругом тебя! Ну, ты бы меня не любила, — и пусть, ну что же? Всё и было бы так, всё бы и оставалось так. Рассказывала бы только мне как другу, — вот бы радовались, и смеялись радостно, глядя друг другу в глаза.',
    parte: 'Segundo capítulo',
    capitulo: 'IV',
    tipo: 'monologo-ou-dialogo',
    fonte: 'uma-criatura-docil/2-04.txt',
    estados: { culpa: 3, amor: 3, desesperanca: 2 },
    intensidade: 3,
    justificativa:
      'O carinho que ele escondeu por orgulho só encontra palavras quando ela já não pode ouvir. É o luto misturado ao arrependimento do que não foi dito.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'sonho-03',
    obra: 'O Sonho de um Homem Ridículo',
    voz: 'O homem ridículo, narrador',
    texto:
      'Antes, porém, eu sofria muito por parecer ridículo. Não parecer: ser. Sempre fui ridículo e sei disso, talvez, desde que nasci. Talvez já aos sete anos eu soubesse que era ridículo. Depois estudei na escola, depois na universidade e, vejam só, quanto mais eu estudava, mais aprendia que era ridículo. De modo que, para mim, todo o meu estudo universitário parecia existir, no fim das contas, só para me provar e me explicar, à medida que eu me aprofundava nele, que eu era ridículo.',
    original:
      'А прежде я тосковал очень оттого, что казался смешным. Не казался, а был. Я всегда был смешон, и знаю это, может быть, с самого моего рождения. Может быть, я уже семи лет знал, что я смешон. Потом я учился в школе, потом в университете и что же — чем больше я учился, тем больше я научался тому, что я смешон. Так что для меня вся моя университетская наука как бы для того только и существовала под конец, чтобы доказывать и объяснять мне, по мере того как я в нее углублялся, что я смешон.',
    capitulo: 'I',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-sonho-de-um-homem-ridiculo/texto.txt',
    estados: { vergonha: 3, solidao: 2, orgulho: 1 },
    intensidade: 2,
    justificativa:
      'A vergonha virou o centro de tudo o que ele aprende sobre si. Fala a quem carrega desde cedo a impressão de ser inadequado.',
    situacao: 'aprovada',
  },
  {
    ...comum,
    id: 'sonho-04',
    obra: 'O Sonho de um Homem Ridículo',
    voz: 'O homem ridículo, narrador',
    texto:
      'Digo mais: vá lá que isso nunca se realize, que nunca haja paraíso (isso eu entendo muito bem!), pois ainda assim vou continuar pregando. E, no entanto, é tão simples: em um só dia, em uma só hora, tudo se arranjaria de uma vez! O principal é: ame os outros como a si mesmo. Isso é o principal, e isso é tudo, não é preciso mais absolutamente nada: você logo descobrirá como se arranjar.',
    original:
      'Больше скажу: пусть, пусть это никогда не сбудется и не бывать раю (ведь уже это-то я понимаю!), — ну, а я все-таки буду проповедовать. А между тем так это просто: в один бы день, в один бы час — все бы сразу устроилось! Главное — люби других как себя, вот что главное, и это все, больше ровно ничего не надо: тотчас найдешь как устроиться.',
    capitulo: 'V',
    tipo: 'monologo-ou-dialogo',
    fonte: 'o-sonho-de-um-homem-ridiculo/texto.txt',
    estados: { fe: 3, amor: 3, desilusao: 1 },
    intensidade: 2,
    justificativa:
      'Ele sabe que talvez nunca dê certo e decide continuar mesmo assim. Uma esperança que já passou pela descrença.',
    situacao: 'aprovada',
  },
]
